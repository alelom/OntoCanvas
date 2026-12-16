/**
 * A change to the documentation only (#264) runs no unit or E2E tests, on a pull request or on main: it is still
 * released and deployed. What counts as documentation: the site (docs/, zensical.toml) and Markdown anywhere.
 */
import { describe, it, expect } from 'vitest';
import { isDocsOnly } from '../../scripts/ci/docsOnly.mjs';

describe('isDocsOnly', () => {
  it('is true for the documentation site and Markdown files, wherever they are', () => {
    expect(isDocsOnly(['docs/canvas.md', 'docs/editing/classes.md'])).toBe(true);
    expect(isDocsOnly(['docs/assets/OntoCanvas.png', 'zensical.toml'])).toBe(true);
    expect(isDocsOnly(['README.md', 'examples/README.md', 'CLAUDE.md'])).toBe(true);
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
});
