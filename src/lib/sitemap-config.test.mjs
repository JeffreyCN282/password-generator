import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const config = require(path.join(repoRoot, 'next-sitemap.config.js'));

test('internal /cjk URLs are dropped (the proxy redirects them to /zh and /ja)', async () => {
  for (const p of ['/cjk', '/cjk/zh', '/cjk/ja/guides/wifi-password-guide']) {
    assert.equal(await config.transform(config, p), null, p);
  }
  assert.ok(await config.transform(config, '/zh/guides'));
});

test('root / is excluded (redirects to /en); /en is canonical', async () => {
  assert.equal(await config.transform(config, '/'), null);
  const urls = (await config.additionalPaths(config)).map((e) => e.loc);
  assert.ok(urls.includes('/en'));
  assert.ok(!urls.includes('/'));
});

test('password-statistics-2026 is listed for all 12 locales', async () => {
  const urls = (await config.additionalPaths(config)).map((e) => e.loc);
  const stats = urls.filter((loc) => loc.endsWith('/password-statistics-2026')).sort();
  assert.deepEqual(stats, ['de', 'en', 'es', 'fr', 'it', 'ja', 'pl', 'pt', 'ru', 'uk', 'vi', 'zh'].map((l) => `/${l}/password-statistics-2026`));
});
