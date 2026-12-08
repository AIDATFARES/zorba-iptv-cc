/**
 * Builds the Zorba IPTV brand files and the flat blog illustrations.
 *   npm run assets
 * Mark: a white Z with a terracotta underline on an emerald rounded square.
 * Outputs: public/brand/*, src/app/icon.svg, apple-icon.png, favicon.ico, public/og/zorba-share.png,
 *          public/images/blog/zb-*.webp
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);
const C = { blue: '#0f5c4a', blueDeep: '#0a4538', orange: '#b04a25', ink: '#1d2a26', muted: '#55625c', line: '#d9cdb3', page: '#f6f0e4' };
const FONT = 'Segoe UI, Arial, sans-serif';

const markInner = () => `<rect width="64" height="64" rx="14" fill="${C.blue}"/>
  <path d="M19 20h26L19 44h26" fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="19" y="50" width="26" height="4" rx="2" fill="#e9a27c"/>`;
const markSvg = (s = 64) => `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 64 64">${markInner()}</svg>`;
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="270" height="64" viewBox="0 0 270 64"><g>${markInner()}</g>
  <text x="76" y="43" font-family="${FONT}" font-size="31" font-weight="700" fill="${C.ink}">Zorba IPTV</text></svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

const t = (x, y, s, size = 26, fill = C.ink, weight = 700, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${s}</text>`;
const frame = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${C.page}"/>${body}</svg>`;
const bar = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}"/>`;

/* ---- OG share image: flat, with the hero capture ---- */
const heroBuf = await sharp(out('public', 'images', 'sections', 'zb-hero-lounge.webp')).resize(544, 270, { fit: 'cover' }).png().toBuffer();
const og = frame(1200, 630, `
  <g transform="translate(70 60) scale(1.1)">${markInner()}</g>
  ${t(155, 108, 'Zorba IPTV', 52, C.ink, 700)}
  ${t(70, 250, 'Best IPTV subscription', 50, C.ink, 700)}
  ${t(70, 312, 'in 4K, for USA, Canada &amp; Europe', 50, C.blue, 700)}
  ${t(70, 390, '50,000+ live channels · 200,000+ movies &amp; series', 26, C.muted, 600)}
  ${t(70, 430, 'TV guide · 1 to 3 screens · 24/7 WhatsApp support', 26, C.muted, 600)}
  <rect x="70" y="480" width="250" height="60" rx="8" fill="${C.blue}"/>${t(195, 519, 'Free trial on request', 26, '#ffffff', 700, 'middle')}
  <rect x="590" y="190" width="544" height="270" rx="10" fill="${C.line}"/>`);

/* ---- Blog illustrations (flat) ---- */
const figs = {
  'blog/zb-cover-plan-length': frame(1200, 800, `
    ${[['3 months', '$35', 0], ['6 months', '$49.99', 1], ['12 months', '$69.99', 2]].map(([m, p, i]) => `
      <g transform="translate(${100 + i * 340} 190)">
        <rect width="300" height="420" rx="14" fill="#fff" stroke="${i === 2 ? C.blue : C.line}" stroke-width="${i === 2 ? 6 : 2}"/>
        ${t(150, 80, m, 34, C.ink, 700, 'middle')}
        ${t(150, 170, p, 56, i === 2 ? C.blue : C.ink, 700, 'middle')}
        ${bar(50, 220, 200, 14, '#e4d9c1')}${bar(50, 252, 150, 14, '#e4d9c1')}${bar(50, 284, 180, 14, '#e4d9c1')}
        <rect x="50" y="340" width="200" height="48" rx="8" fill="${i === 2 ? C.blue : '#e4d9c1'}"/>
      </g>`).join('')}
    ${t(100, 120, 'Which plan length fits?', 50, C.ink, 700)}`),
  'blog/zb-cover-buffering': frame(1200, 800, `
    <rect x="170" y="130" width="860" height="490" rx="16" fill="${C.ink}"/>
    <circle cx="600" cy="375" r="96" fill="none" stroke="#334155" stroke-width="18"/>
    <path d="M600 279A96 96 0 0 1 696 375" fill="none" stroke="#f97316" stroke-width="18" stroke-linecap="round"/>
    ${bar(480, 540, 240, 14, '#3b4a44')}${bar(480, 540, 90, 14, C.blue)}
    <rect x="540" y="620" width="120" height="40" fill="#94a3b8"/><rect x="450" y="660" width="300" height="18" rx="9" fill="#94a3b8"/>
    ${t(600, 740, 'Stream stalling? Work through it in order', 34, C.ink, 700, 'middle')}`),
  'blog/zb-fig-monthly-cost': frame(1200, 800, `
    ${t(80, 100, 'What one screen costs per month', 42, C.ink, 700)}
    ${t(80, 146, 'Plan price divided by the number of months', 24, C.muted, 500)}
    ${[['3 months · $35', 11.67], ['6 months · $49.99', 8.33], ['12 months · $69.99', 5.83]].map(([s, v], i) => `
      ${t(80, 270 + i * 170, s, 30, C.ink, 700)}
      ${bar(80, 290 + i * 170, v * 62, 62, i === 2 ? C.blue : C.line)}
      ${t(104 + v * 62, 334 + i * 170, `$${v.toFixed(2)} / month`, 30, i === 2 ? C.blue : C.ink, 700)}`).join('')}`),
  'blog/zb-fig-screens-cost': frame(1200, 800, `
    ${t(80, 100, '12-month plan: total by number of screens', 42, C.ink, 700)}
    ${t(80, 146, 'Two screens cost twice the single price, minus 10%', 24, C.muted, 500)}
    ${[['1 screen', 69.99, '$69.99'], ['2 screens', 125.98, '$125.98'], ['3 screens', 209.97, '$209.97']].map(([s, v, l], i) => `
      ${bar(170 + i * 320, 700 - v * 2.4, 180, v * 2.4, i === 1 ? C.blue : C.line)}
      ${t(260 + i * 320, 684 - v * 2.4, l, 32, i === 1 ? C.blue : C.ink, 700, 'middle')}
      ${t(260 + i * 320, 750, s, 28, C.muted, 600, 'middle')}`).join('')}`),
  'blog/zb-fig-speed-needs': frame(1200, 800, `
    ${t(80, 100, 'Download speed to plan for, per screen', 42, C.ink, 700)}
    ${t(80, 146, 'A rough guide: real needs depend on the stream and the app', 24, C.muted, 500)}
    ${[['SD', 3, '~3 Mbps'], ['HD 720p', 6, '5-8 Mbps'], ['Full HD', 12, '10-15 Mbps'], ['4K UHD', 25, '25+ Mbps']].map(([s, v, l], i) => `
      ${bar(130 + i * 265, 700 - v * 18, 170, v * 18, i === 3 ? C.orange : i === 2 ? C.blue : C.line)}
      ${t(215 + i * 265, 688 - v * 18, l, 26, C.ink, 700, 'middle')}
      ${t(215 + i * 265, 750, s, 28, C.muted, 600, 'middle')}`).join('')}`),
  'blog/zb-fig-home-path': frame(1200, 800, `
    ${t(80, 100, 'Where a stream can slow down at home', 42, C.ink, 700)}
    ${[['Provider servers', C.blue], ['Your broadband line', '#0e7490'], ['Router &amp; Wi-Fi', C.orange], ['Device &amp; player', C.blueDeep]].map(([s, col], i) => `
      <g transform="translate(${70 + i * 280} 300)"><rect width="240" height="220" rx="14" fill="#fff" stroke="${C.line}" stroke-width="2"/>
      <circle cx="120" cy="80" r="40" fill="${col}"/>${t(120, 165, s, 23, C.ink, 700, 'middle')}</g>
      ${i < 3 ? `<path d="M${312 + i * 280} 410h34" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><path d="M${342 + i * 280} 398l14 12-14 12z" fill="${C.ink}"/>` : ''}`).join('')}
    ${t(600, 640, 'Check from right to left: device, Wi-Fi, line, then ask support', 26, C.muted, 600, 'middle')}`),
};

await mkdir(out('public', 'brand'), { recursive: true });
await mkdir(out('public', 'og'), { recursive: true });
await mkdir(out('public', 'images', 'blog'), { recursive: true });
await writeFile(out('public', 'brand', 'zorba-mark.svg'), markSvg());
await writeFile(out('public', 'brand', 'zorba-logo.svg'), logoSvg);
await writeFile(out('src', 'app', 'icon.svg'), markSvg());
const png = (size) => sharp(Buffer.from(markSvg(size))).resize(size, size).png().toBuffer();
await sharp(await png(180)).toFile(out('src', 'app', 'apple-icon.png'));
await sharp(await png(192)).toFile(out('public', 'brand', 'zorba-icon-192.png'));
await sharp(await png(512)).toFile(out('public', 'brand', 'zorba-icon-512.png'));
await writeFile(out('src', 'app', 'favicon.ico'), pngToIco(await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await png(size) })))));
await sharp(Buffer.from(og)).composite([{ input: heroBuf, left: 592, top: 192 }]).png({ compressionLevel: 9 }).toFile(out('public', 'og', 'zorba-share.png'));
for (const [name, svg] of Object.entries(figs)) {
  await sharp(Buffer.from(svg), { density: 144 }).resize(2400, 1600).webp({ quality: 90 }).toFile(out('public', 'images', `${name}.webp`));
}
console.log('Assets written');
