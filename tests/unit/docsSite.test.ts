/**
 * The documentation site's configuration (#258, #264): built next to the app, and each page has a pencil that opens its
 * source in GitHub's editor.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const config = readFileSync(join(ROOT, 'zensical.toml'), 'utf8').split(/\r?\n/);

describe('zensical.toml', () => {
  it('builds the site into dist/docs, where the deployed app serves it', () => {
    expect(config).toContain('site_dir = "dist/docs"');
  });

  it("links each page to its source in GitHub's editor", () => {
    expect(config).toContain('repo_url = "https://github.com/alelom/OntoCanvas"');
    expect(config).toContain('edit_uri = "edit/main/docs/"');
    expect(config).toContain('  "content.action.edit",');
    expect(existsSync(join(ROOT, 'docs', 'index.md'))).toBe(true);
  });
});
