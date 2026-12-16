/**
 * A change to the documentation only (#264) runs no unit or E2E test, on a pull request or on main: it is still
 * released and deployed. What counts as documentation: the site's pages (docs/) and Markdown anywhere, except a file a
 * unit test reads (tests/unitSelect.json `reads`): its change must run that test.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDocsOnly } from '../../scripts/ci/docsOnly.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const reads = JSON.parse(readFileSync(join(ROOT, 'tests', 'unitSelect.json'), 'utf8')).reads as Record<string, string[]>;

describe('isDocsOnly', () => {
  it('is true for the documentation pages and Markdown files, wherever they are', () => {
    expect(isDocsOnly(['docs/canvas.md', 'docs/editing/classes.md'])).toBe(true);
    expect(isDocsOnly(['docs/assets/OntoCanvas.png'])).toBe(true);
    expect(isDocsOnly(['examples/README.md', 'CLAUDE.md'])).toBe(true);
  });

  it('is false as soon as one file is anything else', () => {
    expect(isDocsOnly(['docs/canvas.md', 'src/main.ts'])).toBe(false);
    expect(isDocsOnly(['package.json'])).toBe(false);
    expect(isDocsOnly(['examples/display/tooltips.ttl'])).toBe(false);
    expect(isDocsOnly(['.github/workflows/deploy.yml'])).toBe(false);
  });

  it('is false for no files: a diff that could not be read runs everything', () => {
    expect(isDocsOnly([])).toBe(false);
  });

  it('does not take a file that only starts like the docs folder for it', () => {
    expect(isDocsOnly(['docsSomething.ts'])).toBe(false);
    expect(isDocsOnly(['src/docs/notes.ts'])).toBe(false);
  });

  // #265 review: the README's generated E2E table and badges, and the site's configuration, are checked by unit tests.
  it('is false for a file a unit test reads, so that test still runs', () => {
    expect(isDocsOnly(['README.md'])).toBe(false);
    expect(isDocsOnly(['zensical.toml'])).toBe(false);
    expect(isDocsOnly(['docs/canvas.md', 'README.md'])).toBe(false);
  });

  it('takes what the unit tests read from tests/unitSelect.json, so the two cannot drift apart', () => {
    expect(Object.keys(reads)).toContain('zensical.toml');
    for (const path of Object.keys(reads)) {
      const file = path.endsWith('/') ? `${path}notes.md` : path;
      expect(isDocsOnly([file]), file).toBe(false);
    }
  });
});
