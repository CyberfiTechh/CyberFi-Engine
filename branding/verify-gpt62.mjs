import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(process.argv[2] ?? '.');
const overlay = dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(readFileSync(join(overlay, 'gpt62-source.json'), 'utf8'));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
assert.equal(hash(readFileSync(join(overlay, manifest.patch))), manifest.patchSha256);
for (const [file, expected] of Object.entries(manifest.sourceFiles)) {
  assert.equal(hash(readFileSync(join(root, file), 'utf8').replaceAll('\r\n', '\n')), expected, file);
}
if (process.argv.includes('--source-only')) {
  console.log(JSON.stringify({ sourceFiles: Object.keys(manifest.sourceFiles).length, patch: 'verified' }));
  process.exit(0);
}
const require = createRequire(join(root, 'packages/happy-agent/package.json'));
const providerRoot = dirname(dirname(require.resolve('@slopus/happy-providers')));
const compiledRoot = join(root, 'packages/happy-providers');
const load = path => import(pathToFileURL(path).href);
const { verifyProviderBinding } = await load(join(root, 'packages/happy-agent/scripts/verifyProviderBinding.ts'));
verifyProviderBinding(providerRoot, compiledRoot);
const { getCodexModelProperties } = await load(join(providerRoot, 'dist/vendors/codex/impl/getCodexModelProperties.js'));
const { resolveCodexModelId } = await load(join(providerRoot, 'dist/vendors/codex/impl/resolveCodexModelId.js'));
const { codexCliAgent } = await load(join(providerRoot, 'dist/vendors/foreignAgents/codexCliAgent.js'));
const { CODEX_PINNED_VERSION, codexAppServerLaunch } = await load(join(providerRoot, 'dist/vendors/codexAppServer/resolveCodexExecutable.js'));
assert.equal(CODEX_PINNED_VERSION, '0.166.0');
const providerRequire = createRequire(join(providerRoot, 'package.json'));
const codexPackage = JSON.parse(readFileSync(providerRequire.resolve('@openai/codex/package.json'), 'utf8'));
assert.equal(codexPackage.version, CODEX_PINNED_VERSION);
for (const [model, contextWindow] of [['gpt-6.2-sol', 500_000], ['gpt-6.2-astra', 272_000]]) {
  assert.equal(resolveCodexModelId(`openai/${model}`), model);
  assert.deepEqual(getCodexModelProperties(model), { compactionHash: '3000', contextWindow, defaultEffort: 'low', responsesLite: true });
  const cliModel = codexCliAgent.models.find(entry => entry.id === `codex-cli/${model}`);
  assert.equal(cliModel?.contextWindow, contextWindow);
  assert.equal(cliModel?.defaultEffort, 'low');
}
const launch = codexAppServerLaunch();
assert(isAbsolute(launch.command), 'Verify the bundled Codex executable, rather than a global CLI or package-manager fallback.');
const binaryVersion = execFileSync(launch.command, ['--version'], { encoding: 'utf8', timeout: 20_000 }).trim();
assert.equal(binaryVersion, `codex-cli ${CODEX_PINNED_VERSION}`);
console.log(JSON.stringify({ models: ['openai/gpt-6.2-sol', 'openai/gpt-6.2-astra'], providerBinding: 'verified', codexVersion: codexPackage.version, binaryVersion }));