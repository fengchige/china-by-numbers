// China by Numbers — entrypoint (Node 22, standard library only).
//
// The site is plain static files under app/ (index.html, CSS, ES modules,
// no build step, nothing loaded over the network). This program hands it in:
// it copies app/ and screenshots/ from beside this file into /output and
// writes /output/dossier.json with the vendored make.fun library, exactly as
// the gate rebuilds it. vendor/makefun-frontend.ts stays as the kit ships it.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, INDEX_HTML_MAX_BYTES, type DossierCaps } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: only text_max_bytes shapes the dossier's bytes; the
// others refuse an entry the scorer would refuse anyway.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`wrote ${join(out, 'dossier.json')}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(listRefusals(out, caps).join('\n'));
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}

// ---- local refusal report (for a developer run; the gate has its own) ----
//
// Walks out/ the way buildDossier does and names every cap or rule the
// entry breaks, so a local run shows all of them at once instead of only
// the first one buildDossier stops at.

function listRefusals(dir: string, caps: DossierCaps): string[] {
  const found: string[] = [];
  const appDir = join(dir, 'app');
  let entries = 0;
  let bytes = 0;
  const walk = (rel: string): void => {
    let items;
    try {
      items = readdirSync(rel === '' ? appDir : join(appDir, rel), { withFileTypes: true });
    } catch {
      found.push(`dossier: app/${rel} cannot be read`);
      return;
    }
    for (const e of items) {
      const path = rel === '' ? e.name : `${rel}/${e.name}`;
      entries++;
      if (Buffer.byteLength(path) > 1000) found.push(`dossier cap: app/${path} path is over 1,000 bytes`);
      const st = lstatSync(join(appDir, path));
      if (st.isDirectory()) walk(path);
      else if (st.isFile()) bytes += st.size;
      else found.push(`dossier: app/${path} is not a plain file`);
    }
  };
  if (!existsSync(appDir)) {
    found.push('dossier: app/ is missing');
  } else {
    walk('');
    if (entries > (caps.app_max_files ?? Infinity)) found.push(`dossier cap: app/ has ${entries} entries`);
    if (bytes > (caps.app_max_bytes ?? Infinity)) found.push(`dossier cap: app/ is ${bytes} bytes`);
    const index = join(appDir, 'index.html');
    if (!existsSync(index)) found.push('dossier: app/index.html is missing');
    else if (lstatSync(index).size > INDEX_HTML_MAX_BYTES) found.push('dossier cap: app/index.html is over 1 MiB');
  }
  const shotsDir = join(dir, 'screenshots');
  if (!existsSync(shotsDir)) {
    found.push('dossier: screenshots/ is missing');
  } else {
    const shots = readdirSync(shotsDir).filter((n) => !n.startsWith('.')).sort();
    if (shots.length === 0) found.push('dossier: screenshots/ holds no image');
    if (shots.length > 4) found.push(`dossier cap: screenshots/ has ${shots.length} files (max 4)`);
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    for (const name of shots) {
      const p = join(shotsDir, name);
      if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) found.push(`dossier: screenshots/${name} has a bad name`);
      if (lstatSync(p).size > 262144) found.push(`dossier cap: screenshots/${name} is over 256 KiB`);
      const head = readFileSync(p).subarray(0, 8);
      if (!head.equals(png) && !(head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff)) {
        found.push(`dossier: screenshots/${name} is neither PNG nor JPEG`);
      }
    }
  }
  if (found.length === 0) found.push('main.ts: no refusal found locally; buildDossier stopped at its first one');
  return [`main.ts: buildDossier refuses this entry (${found.length} reason${found.length === 1 ? '' : 's'}):`, ...found.map((l) => `  ${l}`)];
}
