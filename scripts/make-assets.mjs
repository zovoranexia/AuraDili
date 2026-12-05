// Generates the brand web assets (transparent logo variants, emblem, favicon, PWA icons) from the supplied
// Aura Dili logo (design/source/logo-auradili.webp: gold / rose-gold artwork on deep navy).
// Run: npm run assets   (node scripts/make-assets.mjs)
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const src = (f) => path.join(root, 'design/source', f);
const pub = (...p) => path.join(root, 'public', ...p);
fs.mkdirSync(pub('images/brand'), { recursive: true });

const NAVY = { r: 0x12, g: 0x23, b: 0x3a }; // brand navy, measured from the logo background

/** Turn the navy background into real transparency (alpha from the distance to the background colour). */
async function transparent(buffer) {
  const { data, info } = await sharp(buffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  // estimate the background from the 4 corners of the crop (it is a flat colour with faint grain)
  const bg = [0, 0, 0];
  const corners = [[2, 2], [info.width - 3, 2], [2, info.height - 3], [info.width - 3, info.height - 3]];
  for (const [x, y] of corners) { const i = (y * info.width + x) * 4; bg[0] += data[i]; bg[1] += data[i + 1]; bg[2] += data[i + 2]; }
  for (let k = 0; k < 3; k++) bg[k] /= corners.length;
  const out = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 4) {
    const p = [data[i], data[i + 1], data[i + 2]];
    const d = Math.max(p[0] - bg[0], p[1] - bg[1], p[2] - bg[2], 0);
    let a = Math.min(1, Math.max(0, (d - 14) / 120)); // 14 = grain floor
    if (a < 0.02) { out[i + 3] = 0; continue; }
    const c = p.map((v, k) => Math.max(0, Math.min(255, (v - (1 - a) * bg[k]) / a)));
    out[i] = c[0]; out[i + 1] = c[1]; out[i + 2] = c[2]; out[i + 3] = Math.round(a * 255);
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } });
}

const logoSrc = src('logo-auradili.webp');
const region = (left, top, right, bottom) => ({ left, top, width: right - left, height: bottom - top });
const crop = (r) => sharp(logoSrc).extract(r).toBuffer();

// Full lock-up (emblem + wordmark + tagline) and wordmark without the tagline
await (await transparent(await crop(region(290, 180, 1050, 560)))).png().toFile(pub('images/brand/logo-full.png'));
await (await transparent(await crop(region(290, 180, 1050, 485)))).png().toFile(pub('images/brand/logo-wordmark.png'));
// Sun + waves + leaf emblem, cut from the original artwork (never redrawn): the letters below it are erased and the
// waves that run off to the left towards the "A" fade out softly. Used by the hero, backgrounds, favicon and app icons.
{
  const R = region(520, 184, 960, 352);
  const { data, info } = await (await transparent(await crop(R))).raw().toBuffer({ resolveWithObject: true });
  const FEATHER = 90;                    // px of fade on the left edge
  const ERASE = { x: 770 - R.left, y: 326 - R.top }; // top of the "D" of "Dili" starts here
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const i = (y * info.width + x) * 4 + 3;
      if (x >= ERASE.x && y >= ERASE.y) { data[i] = 0; continue; }
      if (x < FEATHER) data[i] = Math.round(data[i] * (x / FEATHER) ** 1.5);
    }
  }
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim({ threshold: 2 }).png().toFile(pub('images/brand/mark.png'));
}

// Favicon / PWA icons: emblem centred on a navy rounded square
async function icon(size, { radius = 0.22, inner = 0.62 } = {}) {
  const mark = await sharp(pub('images/brand/mark.png')).resize({ width: Math.round(size * inner), kernel: 'lanczos3' }).toBuffer();
  const mask = Buffer.from(`<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${Math.round(size * radius)}" fill="#fff"/></svg>`);
  const tile = await sharp({ create: { width: size, height: size, channels: 4, background: { ...NAVY, alpha: 1 } } })
    .composite([{ input: mark, gravity: 'center' }]).png().toBuffer();
  return radius ? sharp(tile).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer() : tile;
}
await sharp(await icon(64)).toFile(pub('favicon.png'));
await sharp(await icon(180, { radius: 0 })).toFile(pub('apple-touch-icon.png'));
await sharp(await icon(192, { radius: 0, inner: 0.56 })).toFile(pub('icon-192.png'));   // maskable: keep inside the safe zone
await sharp(await icon(512, { radius: 0, inner: 0.56 })).toFile(pub('icon-512.png'));
await sharp(await icon(512)).toFile(pub('images/brand/monogram.png'));

console.log('brand assets generated');
