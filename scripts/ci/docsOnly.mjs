/**
 * Whether a change touches the documentation only (#264), in which case no unit or E2E test runs for it: on a pull
 * request (test.yml) or on main (main-verify.yml), where it is still released and deployed. A file a unit test reads is
 * not documentation only, even when it is Markdown.
 *
 *   node scripts/ci/docsOnly.mjs <base> <head>
 *
 * Prints the changed files and the answer, and writes `docs_only=true|false` to $GITHUB_OUTPUT when it is set. A diff
 * that cannot be read (no base, as on a branch's first push) answers false, so everything runs.
 */
import { execFileSync } from 'node:child_process';
import { appendFileSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { matchesPattern } from '../e2eSelect.mjs';

/** The documentation: the site's pages, and Markdown anywhere. */
const DOCUMENTATION = [/^docs\//, /\.md$/i];

/**
 * The files a unit test reads from disk (tests/unitSelect.json `reads`: the README's generated table and badges, the
 * site's configuration). A change to one must run that test, so it is never documentation only (#265 review).
 */
const READ_BY_TESTS = Object.keys(
  JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'tests', 'unitSelect.json'), 'utf8')).reads
);

/** True when there are changed files and every one is documentation that no unit test reads. */
export function isDocsOnly(files) {
  return (
    files.length > 0 &&
    files.every(
      (file) => DOCUMENTATION.some((pattern) => pattern.test(file)) && !READ_BY_TESTS.some((path) => matchesPattern(file, path))
    )
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [base, head = 'HEAD'] = process.argv.slice(2);
  let files = [];
  if (base && !/^0+$/.test(base)) {
    try {
      // Three dots: what the head changed since it left the base (the same as two dots when the base is an ancestor).
      files = execFileSync('git', ['diff', '--name-only', `${base}...${head}`], { encoding: 'utf8' }).split('\n').filter(Boolean);
    } catch (err) {
      console.log(`Could not list the changed files (${err.message.split('\n')[0]}): everything runs.`);
    }
  }
  const docsOnly = isDocsOnly(files);
  console.log(`${files.length} changed file(s):\n${files.map((f) => `  ${f}`).join('\n')}`);
  console.log(docsOnly ? 'Documentation only: no unit or E2E test runs.' : 'Not documentation only: the tests run.');
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `docs_only=${docsOnly}\n`);
}
