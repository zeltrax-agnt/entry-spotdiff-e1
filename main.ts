// Lantern Twins hand-in program (Node 22, standard library only).
// Copies the static game and its screenshots beside this file into the
// output directory (/output in the grader, $MAKEFUN_OUTPUT_DIR locally),
// then writes dossier.json with the kit's vendored buildDossier library,
// under the same caps the sealed scorer applies.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log('Lantern Twins: game/, screenshots/ and dossier.json written to', out);
  console.log('Lantern Twins: dossier is', Buffer.byteLength(dossier), 'bytes');
} catch (err) {
  if (err instanceof DossierError) {
    console.error('Lantern Twins: dossier refused:', err.message);
  } else {
    console.error('Lantern Twins: hand-in failed:', err);
  }
  process.exitCode = 1;
}
