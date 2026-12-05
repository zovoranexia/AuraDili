// Turns the five supplied payment logos (design/source/payments/*.png) plus a drawn TuQR mark into plain one-colour icons:
// artwork in the logo's gold gradient on a transparent background, all fitted into the same 256x256 box, for the dark footer.
// Output: public/images/payments/{bank-bnctl,atm-p24,tuqr,mosan,tpay,cod}-gold.webp
// Run: npm run assets:payment-icons   (optional: node scripts/make-payment-icons.mjs <preview.png> writes a sheet on navy)
import sharp from 'sharp';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const src = (f) => path.join(root, 'design/source/payments', f);
const out = (n) => path.join(root, 'public/images/payments', `${n}-gold.webp`);
const BOX = 256, FIT = 212;

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/** Build a white RGBA image whose alpha is alphaOf(r, g, b, a, x, y) (all colour channels 0..1) for every source pixel. */
async function whiteFrom(input, alphaOf) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = Buffer.alloc(data.length);
  for (let i = 0, p = 0; i < data.length; i += 4, p++) {
    const r = data[i] / 255, g = data[i + 1] / 255, b = data[i + 2] / 255, a = data[i + 3] / 255;
    const x = p % info.width, y = Math.floor(p / info.width);
    px[i] = px[i + 1] = px[i + 2] = 255;
    px[i + 3] = Math.round(255 * Math.min(1, Math.max(0, alphaOf(r, g, b, a, x, y, info))));
  }
  return sharp(px, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
}
const lum = (r, g, b) => 0.299 * r + 0.587 * g + 0.114 * b;
const sat = (r, g, b) => { const mx = Math.max(r, g, b); return mx === 0 ? 0 : (mx - Math.min(r, g, b)) / mx; };

// the logo's gold: champagne -> gold -> rose-gold, running from the top-left to the bottom-right of each icon
const STOPS = [[0xe9, 0xd3, 0xa0], [0xcd, 0xa9, 0x6c], [0xd9, 0xa7, 0x8e]];
function goldAt(t) {
  const k = Math.min(1, Math.max(0, t)) * (STOPS.length - 1), i = Math.min(STOPS.length - 2, Math.floor(k)), f = k - i;
  return STOPS[i].map((c, n) => Math.round(c + (STOPS[i + 1][n] - c) * f));
}

/** trim the empty margin, fit into FIT x FIT, centre on a transparent BOX x BOX canvas, tint with the gold gradient, write the webp */
async function finish(whitePng, name) {
  const trimmed = await sharp(whitePng).trim({ threshold: 2 }).png().toBuffer();
  const fitted = await sharp(trimmed).resize({ width: FIT, height: FIT, fit: 'inside', kernel: 'lanczos3' }).png().toBuffer();
  const { data, info } = await sharp({ create: { width: BOX, height: BOX, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: fitted, gravity: 'center' }]).raw().toBuffer({ resolveWithObject: true });
  for (let i = 0, p = 0; i < data.length; i += 4, p++) {
    const [r, g, b] = goldAt(((p % info.width) / info.width) * 0.65 + (Math.floor(p / info.width) / info.height) * 0.35);
    data[i] = r; data[i + 1] = g; data[i + 2] = b; // alpha stays as drawn
  }
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).webp({ quality: 95, alphaQuality: 100 }).toFile(out(name));
}

// ---- ATM transfer (P24): everything that is not the white page (black, red) turns white; the yellow centre falls away,
//      so the "P24" lettering stays as white letters inside the star
await finish(await whiteFrom(src('p24.png'), (r, g, b) => smooth(0.3, 0.55, 1 - lum(r, g, b))), 'atm-p24');

// ---- Bank transfer (BNCTL): the blue emblem is the only saturated thing on the grey glossy tile
{
  const region = await sharp(src('bnctl.png')).extract({ left: 52, top: 52, width: 343, height: 343 }).toBuffer();
  await finish(await whiteFrom(region, (r, g, b) => smooth(0.16, 0.42, sat(r, g, b))), 'bank-bnctl');
}

// ---- T-Pay: inside the round badge (grey ring dropped) keep whatever is bright or coloured: wordmark, wallet, yellow lines
await finish(await whiteFrom(src('tpay.png'), (r, g, b, a, x, y, info) => {
  const cx = info.width / 2, cy = info.height / 2, d = Math.hypot(x - cx, y - cy);
  if (d > info.width * 0.418) return 0;                     // radius 214 of 512: inside the ring
  return smooth(0.18, 0.5, Math.max(lum(r, g, b), sat(r, g, b) * 0.9));
}), 'tpay');

// ---- Mosan: the white mark on the orange square (orange is fully saturated, white is not)
await finish(await whiteFrom(src('mosan.png'), (r, g, b, a) => a * smooth(0.45, 0.8, lum(r, g, b) * (1 - sat(r, g, b)))), 'mosan');

// ---- Cash on delivery: parcel + "COD" without the tiny subtitle; darker = more opaque, so the box keeps its shading
{
  const m = await sharp(src('cod.png')).metadata();
  const cropped = await sharp(src('cod.png')).extract({ left: 8, top: Math.round(m.height * 0.16), width: m.width - 24, height: Math.round(m.height * 0.60) }).toBuffer();
  // the box is tan (saturated, light): its lighter face becomes soft white, the darker face and the red lettering solid white
  await finish(await whiteFrom(cropped, (r, g, b) => Math.max(smooth(0.12, 0.45, 1 - lum(r, g, b)), 0.6 * smooth(0.15, 0.4, sat(r, g, b)))), 'cod');
}

// ---- TuQR: no supplied logo, so a house-made mark: a QR glyph (three finder squares + data modules) and a "TuQR" wordmark
//      drawn as stroked paths (no font dependency), on an integer grid so it is exact and symmetric.
{
  const m = 6, N = 19, gx = (BOX - N * m) / 2, gy = 47;
  const cells = new Set();
  const add = (x, y) => cells.add(`${x},${y}`);
  for (const [x, y] of [[8, 0], [9, 0], [10, 1], [8, 2], [9, 3], [10, 4], [8, 5], [9, 5], [8, 6], [10, 6]]) { add(x, y); add(y, x); }
  const block = [
    '11010110101', '10100101100', '01110010011', '10011011010', '00101100101',
    '11010.....1', '01101.....0', '10010.....1', '01101.....1', '10110.....0', '11011010110',
  ];
  block.forEach((row, j) => [...row].forEach((c, i) => { if (c === '1') add(8 + i, 8 + j); }));
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if (i === 0 || j === 0 || i === 4 || j === 4 || (i === 2 && j === 2)) add(13 + i, 13 + j);
  const W = '#fff';
  const rect = (x, y, w = 1, h = 1) => `<rect x="${gx + x * m}" y="${gy + y * m}" width="${w * m}" height="${h * m}" fill="${W}"/>`;
  const finder = (ox, oy) => `<rect x="${gx + (ox + 0.5) * m}" y="${gy + (oy + 0.5) * m}" width="${6 * m}" height="${6 * m}" fill="none" stroke="${W}" stroke-width="${m}"/>${rect(ox + 2, oy + 2, 3, 3)}`;
  const modules = [...cells].map((k) => { const [x, y] = k.split(',').map(Number); return rect(x, y); }).join('');
  const word = `<g fill="none" stroke="${W}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M78 187H98M88 187V209"/>
    <path d="M105 195V201a8 8 0 0 0 16 0V195M121 195V209"/>
    <ellipse cx="142" cy="198" rx="10" ry="11"/><path d="M146 203L154 212"/>
    <path d="M163 187H171a6 6 0 0 1 0 12H163M170 199L177 209M163 187V209"/>
  </g>`;
  const svg = Buffer.from(`<svg width="${BOX}" height="${BOX}" xmlns="http://www.w3.org/2000/svg">${finder(0, 0)}${finder(N - 7, 0)}${finder(0, N - 7)}${modules}${word}</svg>`);
  await finish(await sharp(svg).png().toBuffer(), 'tuqr');
}

// ---- optional preview sheet on the footer navy
if (process.argv[2]) {
  const names = ['bank-bnctl', 'atm-p24', 'tuqr', 'mosan', 'tpay', 'cod'];
  const gap = 24, pad = 32, W = pad * 2 + names.length * BOX + (names.length - 1) * gap, H = BOX + pad * 2;
  const tiles = await Promise.all(names.map(async (n, i) => ({ input: await sharp(out(n)).png().toBuffer(), left: pad + i * (BOX + gap), top: pad })));
  await sharp({ create: { width: W, height: H, channels: 4, background: '#12233A' } }).composite(tiles).png().toFile(process.argv[2]);
}
console.log('gold payment icons generated');
