/**
 * The structure of the GitHub workflows (#174, #175). Most of this cannot run anywhere but on GitHub, so these checks catch
 * the mistakes that would otherwise show up only there: a job that reads another job's result without depending on it,
 * a Playwright job on a runner it cannot install on, a script that does not exist, a gate that no longer gates.
 */
import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { parse } from 'yaml';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const DIR = join(ROOT, '.github', 'workflows');

interface Job { name?: string; uses?: string; with?: Record<string, string>; needs?: string | string[]; if?: string; 'runs-on'?: string; steps?: { run?: string; uses?: string; if?: string }[]; [k: string]: unknown }
interface Workflow { name: string; on: Record<string, unknown>; jobs: Record<string, Job> }

const files = readdirSync(DIR).filter((f) => f.endsWith('.yml'));
const workflows = Object.fromEntries(files.map((f) => [f, parse(readFileSync(join(DIR, f), 'utf8')) as Workflow]));
const needsOf = (job: Job): string[] => (job.needs === undefined ? [] : Array.isArray(job.needs) ? job.needs : [job.needs]);
const runs = (job: Job): string => (job.steps ?? []).map((s) => s.run ?? '').join('\n');

describe('every workflow', () => {
  it.each(files)('%s: each job it depends on exists', (file) => {
    const wf = workflows[file];
    const missing = Object.entries(wf.jobs).flatMap(([id, job]) => needsOf(job).filter((n) => !wf.jobs[n]).map((n) => `${id} needs ${n}`));
    expect(missing).toEqual([]);
  });

  it.each(files)('%s: a job that reads needs.<job> lists that job in its needs', (file) => {
    const wf = workflows[file];
    const undeclared = Object.entries(wf.jobs).flatMap(([id, job]) => {
      const used = [...JSON.stringify(job).matchAll(/needs\.([\w-]+)\./g)].map((m) => m[1]);
      return [...new Set(used)].filter((u) => !needsOf(job).includes(u)).map((u) => `${id} reads needs.${u} without needing it`);
    });
    expect(undeclared).toEqual([]);
  });

  it.each(files)('%s: a job that installs Playwright runs on ubuntu-24.04 (ubuntu-latest is 26.04, where Chromium cannot be installed)', (file) => {
    const wf = workflows[file];
    const wrong = Object.entries(wf.jobs).filter(([, j]) => /playwright install/.test(runs(j)) && j['runs-on'] !== 'ubuntu-24.04').map(([id]) => id);
    expect(wrong).toEqual([]);
  });

  it.each(files)('%s: the scripts it runs exist', (file) => {
    const wf = workflows[file];
    const scripts = Object.values(wf.jobs).flatMap((j) => [...runs(j).matchAll(/node (scripts\/[\w./-]+\.mjs)/g)].map((m) => m[1]));
    expect([...new Set(scripts)].filter((s) => !existsSync(join(ROOT, s)))).toEqual([]);
  });

  it.each(files)('%s: the workflows it reacts to exist', (file) => {
    const wf = workflows[file];
    const triggered = ((wf.on.workflow_run as { workflows?: string[] } | undefined)?.workflows ?? []);
    const names = Object.values(workflows).map((w) => w.name);
    expect(triggered.filter((t) => !names.includes(t))).toEqual([]);
  });
});

describe('the pull request checks (test.yml)', () => {
  const wf = workflows['test.yml'];

  it('has one check, "Ready to merge", that waits for every other job and runs even when one failed', () => {
    const gate = wf.jobs['ready-to-merge'];
    expect(gate.name).toBe('Ready to merge');
    expect(gate.if).toMatch(/^always\(\)/);
    expect(needsOf(gate).sort()).toEqual(Object.keys(wf.jobs).filter((j) => j !== 'ready-to-merge').sort());
  });

  it('builds the documentation in strict mode, so a broken link fails the pull request (#258)', () => {
    const docs = wf.jobs.docs;
    expect(docs.name).toBe('Docs');
    expect(runs(docs)).toContain('npm run docs:build');
    expect(JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).scripts['docs:build']).toContain('--strict');
  });

  it('runs nothing of the unit job for a documentation-only change: every step after the check is skipped (#264)', () => {
    const steps = (wf.jobs['unit-tests'].steps ?? []) as { id?: string; run?: string; uses?: string; if?: string }[];
    const check = steps.findIndex((s) => s.run?.includes('scripts/ci/docsOnly.mjs'));
    expect(check, 'the docs-only check').toBeGreaterThan(0);
    expect(steps[check].id).toBe('docs');
    for (const step of steps.slice(check + 1)) {
      expect(step.if ?? '', step.run ?? step.uses).toContain("steps.docs.outputs.docs_only != 'true'");
    }
  });

  describe('draft pull requests (#219)', () => {
    const notDraft = "github.event_name != 'pull_request' || github.event.pull_request.draft == false";
    const areaJobs = Object.entries(wf.jobs).filter(([id]) => id.startsWith('e2e-') && id !== 'e2e-select');

    it('starts the checks again when a draft is marked ready for review (ready_for_review is not in the default types)', () => {
      const types = (wf.on.pull_request as { types?: string[] } | null)?.types ?? [];
      expect([...types].sort()).toEqual(['opened', 'ready_for_review', 'reopened', 'synchronize']);
    });

    it('skips the type-check and unit tests, and the selection of E2E areas, while the pull request is a draft', () => {
      expect(wf.jobs['unit-tests'].if).toBe(notDraft);
      expect(wf.jobs['e2e-select'].if).toBe(notDraft);
    });

    it('skips an E2E area with its selection: it needs the selection and has no status function that would run it anyway', () => {
      expect(areaJobs.length).toBeGreaterThan(0);
      for (const [id, job] of areaJobs) {
        expect(needsOf(job), id).toEqual(['e2e-select']);
        expect(job.if ?? '', id).not.toMatch(/always\(\)|failure\(\)|cancelled\(\)|success\(\)/);
      }
    });

    it('does not show a green gate on a draft: "Ready to merge" is skipped with the draft, and still runs when a job failed', () => {
      const gate = wf.jobs['ready-to-merge'];
      expect(gate.if).toBe(`always() && (${notDraft})`);
    });

    it('keeps the public-repo hygiene check on drafts: it takes seconds, and a draft of a public repository is as public as any', () => {
      expect(wf.jobs['hygiene'].if).toBeUndefined();
    });

    it('leaves a manual run and everything on main alone: they are not pull requests', () => {
      expect(wf.on.workflow_dispatch).toBeDefined();
      for (const file of ['main-verify.yml', 'release.yml', 'deploy.yml']) expect(JSON.stringify(workflows[file].on)).not.toContain('pull_request');
    });
  });

  describe('the gate script', () => {
    const gate = (needs: Record<string, { result: string }>) =>
      spawnSync('node', ['scripts/ci/ready-to-merge.mjs'], { cwd: ROOT, encoding: 'utf8', env: { ...process.env, NEEDS: JSON.stringify(needs) } });

    it('is what the gate runs, fed with the results of every job it waits for', () => {
      const job = wf.jobs['ready-to-merge'];
      expect(runs(job)).toContain('scripts/ci/ready-to-merge.mjs');
      expect(JSON.stringify(job)).toContain('toJSON(needs)');
    });

    it('passes when every job that ran passed, and a skipped job (an area nothing touched) counts as passed', () => {
      const r = gate({ hygiene: { result: 'success' }, 'e2e-search': { result: 'success' }, 'e2e-layout': { result: 'skipped' } });
      expect(r.status).toBe(0);
    });

    it('fails when it is given no results at all, rather than passing on nothing', () => {
      expect(gate({}).status).toBe(1);
    });

    it('fails for a failed job and for a cancelled one, and names it', () => {
      const failed = gate({ hygiene: { result: 'success' }, 'e2e-search': { result: 'failure' } });
      expect(failed.status).toBe(1);
      expect(failed.stdout + failed.stderr).toContain('e2e-search');

      const cancelled = gate({ 'unit-tests': { result: 'cancelled' } });
      expect(cancelled.status).toBe(1);
      expect(cancelled.stdout + cancelled.stderr).toContain('unit-tests');
    });
  });

  describe('one check per E2E area (#189)', () => {
    const AREA_WORKFLOW = './.github/workflows/e2e-area.yml';
    const areas = Object.keys(JSON.parse(readFileSync(join(ROOT, 'tests/e2e/areas.json'), 'utf8')).areas as Record<string, unknown>);
    const areaJobs = Object.entries(wf.jobs).filter(([, job]) => job.uses === AREA_WORKFLOW);

    it('has a job for every area of tests/e2e/areas.json, and for nothing else, so a new area cannot be left out of the checks', () => {
      expect(areaJobs.map(([, job]) => job.with?.area).sort()).toEqual([...areas].sort());
    });

    it.each(areas)('%s: runs when the selection holds the area, and is skipped otherwise', (area) => {
      const [id, job] = areaJobs.find(([, j]) => j.with?.area === area)!;
      expect(id).toBe(`e2e-${area}`);
      expect(job.name).toBe(`E2E: ${area}`);
      expect(needsOf(job)).toEqual(['e2e-select']);
      expect(job.if).toBe(`contains(fromJSON(needs.e2e-select.outputs.areas), '${area}')`);
    });

    it('runs each area in the reusable workflow, which takes the area and installs and runs like the old matrix job', () => {
      const area = workflows['e2e-area.yml'];
      expect(area.on).toHaveProperty('workflow_call');
      const job = Object.values(area.jobs)[0];
      expect(job['runs-on']).toBe('ubuntu-24.04');
      expect(runs(job)).toContain('npm run test:e2e:area -- ${{ inputs.area }}');
    });
  });

  it('runs only the unit tests and the E2E areas the change touches on a pull request', () => {
    expect(runs(wf.jobs['unit-tests'])).toContain('test:affected');
    expect(runs(wf.jobs['e2e-select'])).toContain('--changed');
  });

  it('does not let the explanation of the selection fail the selection job: it is only information (#191 review)', () => {
    const step = (wf.jobs['e2e-select'].steps ?? []).find((s) => /--summary/.test(s.run ?? '')) as { 'continue-on-error'?: boolean } | undefined;
    expect(step?.['continue-on-error']).toBe(true);
  });

  it('explains the selection in the summary of the selection job (#189)', () => {
    expect(runs(wf.jobs['e2e-select'])).toMatch(/--summary.*GITHUB_STEP_SUMMARY/);
  });
});

describe('the verification of main (main-verify.yml)', () => {
  const wf = workflows['main-verify.yml'];

  it('runs on a push to main, every night and on demand', () => {
    expect(Object.keys(wf.on).sort()).toEqual(['push', 'schedule', 'workflow_dispatch']);
    expect((wf.on.push as { branches: string[] }).branches).toEqual(['main']);
  });

  describe('a documentation-only push (#264)', () => {
    const skipsOnDocs = "needs.changes.outputs.docs_only != 'true'";

    it('is told apart by a first job, from the files the push changed, and only for a push', () => {
      const changes = wf.jobs.changes;
      expect(changes).toBeDefined();
      expect(runs(changes)).toContain('scripts/ci/docsOnly.mjs');
      expect(JSON.stringify(changes)).toContain('github.event.before');
      expect(JSON.stringify(changes)).toContain("github.event_name == 'push'");
      expect((changes.outputs as Record<string, string>).docs_only).toBeDefined();
    });

    it('skips the whole unit suite and the whole E2E suite', () => {
      for (const job of ['unit', 'e2e']) {
        expect(needsOf(wf.jobs[job]), job).toContain('changes');
        expect(wf.jobs[job].if, job).toBe(skipsOnDocs);
      }
    });

    it('still checks that it is the tip of main, so the run that releases is the newest one, and ends green', () => {
      expect(wf.jobs['still-current'].if).toBe("!failure() && !cancelled() && github.event_name == 'push'");
    });

    it('leaves the badges as they were: no suite ran to report on', () => {
      expect(needsOf(wf.jobs.publish)).toContain('changes');
      expect(wf.jobs.publish.if).toContain(skipsOnDocs);
    });
  });

  // Release and deploy follow only a push-triggered verification, so a push it ignores is never deployed (#262).
  it('verifies a push that changes the documentation, so it is released and deployed, and still skips other Markdown', () => {
    const push = wf.on.push as { paths?: string[]; 'paths-ignore'?: string[] };
    expect(push['paths-ignore'], 'use paths, which can re-include docs/ after excluding Markdown').toBeUndefined();
    // GitHub's globs: "**/" is any number of folders, none included; "**" anything; "*" anything but "/".
    const escape = (text: string) => text.split('*').map((t) => t.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('[^/]*');
    const glob = (pattern: string) =>
      new RegExp('^' + pattern.split('**/').map((p) => p.split('**').map(escape).join('.*')).join('(?:.*/)?') + '$');
    // GitHub's rule: the patterns are read in order; a "!" pattern that matches excludes, a later one that matches includes again.
    const runsFor = (files: string[]) =>
      files.some((file) =>
        (push.paths ?? []).reduce(
          (on, pattern) => (pattern.startsWith('!') ? (glob(pattern.slice(1)).test(file) ? false : on) : glob(pattern).test(file) || on),
          false
        )
      );
    expect(runsFor(['docs/canvas.md'])).toBe(true);
    expect(runsFor(['docs/editing/classes.md'])).toBe(true);
    expect(runsFor(['src/main.ts'])).toBe(true);
    expect(runsFor(['README.md', 'src/main.ts'])).toBe(true);
    expect(runsFor(['README.md'])).toBe(false);
    expect(runsFor(['tests/e2e/README.md', 'CLAUDE.md'])).toBe(false);
  });

  it('runs the whole unit suite once and the whole E2E suite once, never the affected subset', () => {
    expect(runs(wf.jobs.unit)).toMatch(/npm test\b/);
    expect(runs(wf.jobs.e2e)).toContain('test:e2e:full');
    expect(Object.values(wf.jobs).map(runs).join('\n')).not.toMatch(/test:affected|test:e2e:affected|test:e2e:area|--changed/);
  });

  it('is one job per suite, not one per area or per test group', () => {
    expect(Object.keys(wf.jobs).sort()).toEqual(['changes', 'e2e', 'publish', 'report', 'still-current', 'unit']);
    expect(Object.values(wf.jobs).some((j) => j.strategy !== undefined)).toBe(false);
  });

  it('says in the issue that deployment is blocked', () => {
    expect(readFileSync(join(ROOT, 'scripts/ci/reportMainFailure.mjs'), 'utf8')).toContain('deployment stays blocked');
  });

  it('opens an issue when a job failed, and cancels itself when main has moved on', () => {
    expect(runs(wf.jobs.report)).toContain('scripts/ci/reportMainFailure.mjs');
    expect(wf.jobs.report.if).toMatch(/failure/);
    expect(runs(wf.jobs['still-current'])).toContain('gh run cancel');
  });

  it('sets the commit author inside the repository it creates for the badges branch', () => {
    const script = runs(wf.jobs.publish);
    expect(script.indexOf('git init')).toBeGreaterThan(-1);
    expect(script.indexOf('git config user.name')).toBeGreaterThan(script.indexOf('git init'));
  });

  it('does not let a badge problem stop a release', () => {
    expect(wf.jobs.publish['continue-on-error']).toBe(true);
  });
});

describe('the release and the deployment', () => {
  it('release waits for a green verification of main, and only a push releases', () => {
    const release = workflows['release.yml'];
    expect(release.on.push).toBeUndefined();
    expect((release.on.workflow_run as { workflows: string[] }).workflows).toEqual(['Main verification']);
    expect(release.jobs.release.if).toMatch(/conclusion == 'success'/);
    expect(release.jobs.release.if).toMatch(/event == 'push'/);
  });

  it('release pushes with the deploy key, because the ruleset on main would block the workflow token\'s push', () => {
    const checkout = (workflows['release.yml'].jobs.release.steps ?? []).find((s) => s.uses?.startsWith('actions/checkout')) as { with?: Record<string, string> } | undefined;
    expect(checkout?.with?.['ssh-key']).toBe('${{ secrets.RELEASE_DEPLOY_KEY }}');
  });

  it('release checks that the commit it releases is the verified one', () => {
    expect(JSON.stringify(workflows['release.yml'].jobs.release)).toContain('github.event.workflow_run.head_sha');
    expect(runs(workflows['release.yml'].jobs.release)).toContain('gh run cancel');
  });

  it('deploy follows the release, so a red main is never deployed', () => {
    const deploy = workflows['deploy.yml'];
    expect((deploy.on.workflow_run as { workflows: string[] }).workflows).toEqual(['Release']);
    expect(deploy.jobs.deploy.if).toMatch(/conclusion == 'success'/);
  });

  it('deploy and mirror wait for a gate that fails when main is not the released commit', () => {
    const deploy = workflows['deploy.yml'];
    expect(needsOf(deploy.jobs.deploy)).toContain('gate');
    expect(needsOf(deploy.jobs.mirror)).toContain('gate');
    expect(JSON.stringify(deploy.jobs.gate)).toContain('github.event.workflow_run.head_sha');
    expect(runs(deploy.jobs.gate)).toContain('exit 1');
  });

  it('deploy and mirror build the documentation into dist/docs, after the app (#258): Vite empties dist first', () => {
    for (const job of ['deploy', 'mirror']) {
      const steps = workflows['deploy.yml'].jobs[job].steps ?? [];
      const app = steps.findIndex((s) => s.run === 'npm run build');
      const docs = steps.findIndex((s) => s.run === 'npm run docs:build');
      expect(app, job).toBeGreaterThanOrEqual(0);
      expect(docs, job).toBeGreaterThan(app);
      expect(steps.some((s) => s.uses?.startsWith('astral-sh/setup-uv')), job).toBe(true);
    }
    expect(readFileSync(join(ROOT, 'zensical.toml'), 'utf8').split(/\r?\n/)).toContain('site_dir = "dist/docs"');
  });

  it('the verification of main queues a push behind the one running, whatever else is running', () => {
    const group = (workflows['main-verify.yml'].concurrency as { group: string }).group;
    expect(group).toContain("github.event_name == 'push'");
  });
});
