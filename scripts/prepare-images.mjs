/**
 * Prepares every photo for Zorba IPTV (run: node scripts/prepare-images.mjs).
 * Player captures (D:/iptv img/player + two from D:/iptv img/tv): app title bar cropped, upscaled to 1920px wide
 * (lanczos3 + light sharpen), WebP q92. Pixel sizes go to src/data/screen-sizes.json for next/image.
 * Hero = public/images/sections/zb-hero-lounge.webp: Pexels photo 5698335 (free licence),
 * https://www.pexels.com/photo/man-and-woman-sitting-on-couch-and-eating-popcorn-5698335/ ;
 * source saved as scripts/hero-source.jpg (w=2600), scaled to 1280 high, mirrored extension of 640px on the left, WebP q90.
 */
import sharp from 'sharp';
import fs from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, 'public', 'images', ...p);
for (const d of ['player', 'sections', 'blog']) await mkdir(out(d), { recursive: true });
const P = 'D:/iptv img/player', T = 'D:/iptv img/tv';
const pl = fs.readdirSync(P), tv = fs.readdirSync(T);

const screens = {
  'zb-ny-live': `${P}/${pl[1]}`,
  'zb-sky-sports': `${P}/${pl[2]}`,
  'zb-nbc-shows': `${P}/${pl[4]}`,
  'zb-nba-night': `${P}/${pl[7]}`,
  'zb-mercy-film': `${P}/${pl[10]}`,
  'zb-spider-film': `${P}/${pl[11]}`,
  'zb-snoopy-kids': `${P}/${pl[12]}`,
  'zb-outcome-film': `${P}/${pl[13]}`,
  'zb-champions-replay': `${T}/${tv[10]}`,
};
const sizes = {};
for (const [name, src] of Object.entries(screens)) {
  const meta = await sharp(src).metadata();
  const crop = Math.round((58 * meta.width) / 1600);
  const cropped = await sharp(src).extract({ left: 0, top: crop, width: meta.width, height: meta.height - crop }).toBuffer();
  const info = await sharp(cropped).resize({ width: 1920, kernel: 'lanczos3' }).sharpen({ sigma: 0.6 }).webp({ quality: 92 }).toFile(out('player', `${name}.webp`));
  sizes[name] = [info.width, info.height];
}
await writeFile(path.join(root, 'src', 'data', 'screen-sizes.json'), `${JSON.stringify(sizes, null, 2)}\n`);

await sharp(path.join(root, 'scripts', 'hero-source.jpg'))
  .resize({ height: 1280, kernel: 'lanczos3' })
  .extend({ left: 640, extendWith: 'mirror' })
  .sharpen({ sigma: 0.5 })
  .webp({ quality: 90 })
  .toFile(out('sections', 'zb-hero-lounge.webp'));
await sharp('D:/iptv img/streaming-video-services-man-using-remote-control-change-channels-tv-closeup-2048x1392.jpg')
  .resize(1400, 952, { fit: 'cover', kernel: 'lanczos3' })
  .sharpen({ sigma: 0.5 })
  .webp({ quality: 92 })
  .toFile(out('sections', 'zb-remote-wall.webp'));
console.log('done');
