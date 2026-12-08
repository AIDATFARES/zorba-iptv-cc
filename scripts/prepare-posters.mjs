/** Small poster thumbnails for the on-demand strip (source: D:/iptv img/filem). Run: node scripts/prepare-posters.mjs */
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = 'D:/iptv img/filem';
const files = fs.readdirSync(DIR).filter((f) => /\.(webp|jpg|png)$/i.test(f) && !/dffs|\(1\)/.test(f));
let n = 0;
for (const f of files) {
  n += 1;
  await sharp(path.join(DIR, f)).resize(240, 360, { fit: 'cover', kernel: 'lanczos3' }).sharpen({ sigma: 0.4 }).webp({ quality: 86 }).toFile(path.join(root, 'public', 'images', 'posters', `zb-poster-${String(n).padStart(2, '0')}.webp`));
}
console.log(n, 'posters');
