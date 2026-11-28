// DataNusa — program penyerahan entry (Node 22, stdlib saja).
// Menyalin app/ dan screenshots/ dari samping file ini ke /output,
// lalu menulis /output/dossier.json dengan buildDossier dari vendor.
// JANGAN PERNAH menghapus direktori /output itu sendiri: di grader
// /output adalah mount dan rmdir gagal EBUSY -> program exit 1.
// mkdirSync + cpSync saja sudah cukup; isi lama ditimpa oleh salinan baru.
// Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Batas gate (reference/gate.json): hanya text_max_bytes yang membentuk
// byte dossier; sisanya menolak entry yang melanggar batas (lebih dari
// 4 screenshot atau satu di atas 256 KiB; app/ lebih dari 993 file atau
// 16 MiB).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
