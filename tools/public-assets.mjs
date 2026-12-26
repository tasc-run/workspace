// SPDX-License-Identifier: Apache-2.0
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, posix, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { simulatorAssets } from '../../core/simulator/server.ts';
import { findGuides } from '../../web/src/data/find-guides.ts';
import { catalog } from '../../registry/tools/catalog.mjs';

const check = process.argv[2] === '--check';
if (process.argv.length !== (check ? 3 : 2)) throw Error('Usage: node tools/public-assets.mjs [--check]');
const root = new URL('../../web/public/', import.meta.url);
const expected = new Set();

function publish(path, bytes) {
  const file = new URL(path, root);
  if (!file.href.startsWith(root.href) || expected.has(path)) throw Error('Unexpected public path ' + path);
  expected.add(path);
  if (existsSync(file) && readFileSync(file).equals(Buffer.from(bytes))) return;
  if (check) throw Error('Outdated ' + path + '. Run pnpm public:sync in Workspace.');
  mkdirSync(new URL('./', file), { recursive: true });
  writeFileSync(file, bytes);
}

// The browser and the offline QEMU harness use the exact Link and Gateway
// modules. Never silently publish copies that have drifted from their repos.
for (const repo of ['link', 'gateway']) {
  const name = 'find-' + repo + '.ts';
  const upstream = readFileSync(new URL('../../' + repo + '/src/find.ts', import.meta.url));
  const destination = new URL('../../core/simulator/' + name, import.meta.url);
  if (!existsSync(destination) || !readFileSync(destination).equals(upstream)) {
    if (check) throw Error('Stale ' + name + '. Review changes and run pnpm public:sync.');
    writeFileSync(destination, upstream);
  }
}

// Keep the protocol demo and its guides byte-identical to the reviewed sources.
const sources = [
  ...findGuides.map(({ id, file }) => ['docs/' + file, 'guides/find/' + id + '.md']),
  ['find/relay.ts', 'find/relay.ts'],
  ['find/vectors.json', 'find/vectors.json'],
];
for (const [file, target] of sources) {
  const source = readFileSync(new URL('../../specs/' + file, import.meta.url));
  const destination = new URL('../../web/src/' + target, import.meta.url);
  if (existsSync(destination) && readFileSync(destination).equals(source)) continue;
  if (check) throw Error('Outdated Tasc Find source ' + file + '. Run pnpm public:sync in Workspace.');
  mkdirSync(new URL('./', destination), { recursive: true });
  writeFileSync(destination, source);
}
console.log((check ? 'Verified ' : 'Synced ') + sources.length + ' Tasc Find sources.');

const assets = simulatorAssets();
for (const [path, [type, source]] of assets) {
  let data = source;
  if (type === 'text/javascript') {
    const license = ['/find-link.ts', '/find-gateway.ts'].includes(path) ? '' : '// SPDX-License-Identifier: MPL-2.0\n';
    data = license + source.replace(/^\/\/ SPDX-License-Identifier: MPL-2.0\n/, '')
      .replace(/\.ts'/g, ".js'").replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n').replace(/\n+$/, '\n')
      // Avoid loading a cached Core with an older ABI during a deployment.
      .replace(/'([.][^']*?\.(?:wasm|tasc))'/g, (_, url) => {
        const binary = assets.get(posix.join(posix.dirname(path), url));
        if (binary?.[0] !== (url.endsWith('.wasm') ? 'application/wasm' : 'application/octet-stream')) throw Error('Missing simulator module ' + url);
        const version = createHash('sha256').update(binary[1]).digest('hex').slice(0, 16);
        return "'" + url + '?v=' + version + "'";
      });
  }
  if (type === 'text/html') {
    const base = path === '/core/' ? '../' : './';
    const policy = path === '/core/' ? "script-src 'self' 'wasm-unsafe-eval'; connect-src 'self'" : "connect-src 'none'";
    data = source.replace(/(src|href)="\//g, '$1="' + base)
      .replace('.ts"></script>', '.js"></script>').replace('<head>', `<head>
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; ${policy}; base-uri 'none'; form-action 'none'">
  <link rel="canonical" href="https://sim.tasc.run${path}">`);
  }
  publish('sim' + path.replace(/\.ts$/, '.js').replace(/\/$/, '/index.html'), data);
}

const index = catalog();
for (const path of ['index.json', ...index.cartridges.map(item => item.manifest)]) {
  if (!/^(index|cartridges\/[a-z][a-z0-9-]*)\.json$/.test(path)) throw Error('Unexpected catalog filename');
  const bytes = readFileSync(new URL('../../registry/' + path, import.meta.url));
  if (path === 'index.json' && JSON.stringify(JSON.parse(bytes)) !== JSON.stringify(index)) throw Error('Stale Registry index');
  publish('registry/' + path, bytes);
}
for (const dir of ['sim', 'registry']) {
  for (const entry of readdirSync(new URL(dir + '/', root), { recursive: true, withFileTypes: true })) {
    const path = relative(fileURLToPath(root), join(entry.parentPath, entry.name));
    if (!entry.isDirectory() && !expected.has(path)) throw Error('Review extra file before release: ' + path);
  }
}
console.log((check ? 'Verified ' : 'Synced ') + expected.size + ' public simulator and Registry files.');
