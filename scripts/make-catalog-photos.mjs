// Resizes the sample catalogue photos in design/source/photos (free-licence Pexels stock, see docs/PHOTO-CREDITS.md)
// into the web images used by the seed data: products (4:5), category tiles (4:5) and hero slides (4:5).
// Replace the files in public/images/** (or upload real photos in Admin) once you have your own product shots.
// Run: npm run assets:photos
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const from = (id) => path.join(root, 'design/source/photos', `pexels-${id}.jpg`);
const to = (...p) => path.join(root, 'public/images', ...p);
for (const d of ['products', 'categories', 'hero']) fs.mkdirSync(to(d), { recursive: true });

// slug -> Pexels photo id
const PRODUCTS = {
  'oversize-knit-sweater': 7760243,
  'soft-knit-top': 6630834,
  'elegant-handbag': 19354496,
  'camel-handbag': 6649429,
  'trendy-sneakers': 6050912,
  'floral-perfume': 7796498,
  'rose-midi-dress': 902030,
  'slim-blue-jeans': 2343661,
};
const CATEGORIES = { dresses: 902030, tops: 7760243, bottoms: 2343661, bags: 6649429, shoes: 6050912, 'accessories-beauty': 7796498 };
const HERO = { 'hero-1': 7760243, 'hero-2': 19354496, 'hero-3': 902030 };

async function make(id, out, w, h, quality) {
  await sharp(from(id)).resize(w, h, { fit: 'cover', position: 'attention' }).webp({ quality }).toFile(out);
}
for (const [slug, id] of Object.entries(PRODUCTS)) await make(id, to('products', `${slug}.webp`), 1000, 1250, 82);
for (const [slug, id] of Object.entries(CATEGORIES)) await make(id, to('categories', `${slug}.webp`), 640, 800, 80);
for (const [name, id] of Object.entries(HERO)) await make(id, to('hero', `${name}.webp`), 1100, 1375, 82);
console.log('catalogue photos generated');
