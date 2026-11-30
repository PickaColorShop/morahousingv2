// Downloads the stock photographs used by the site (Unsplash License: free for
// commercial use, no attribution required) into src/assets/photos/.
// Runs automatically before `npm run dev` and `npm run build`; skips files that already exist.
// Once the client sends real property photos, replace the files in src/assets/photos/
// (same names) and delete the matching entry below.
import { existsSync, mkdirSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIR = 'src/assets/photos';
const PHOTOS = [
  // Home hero · "Modern apartment building with balconies and cars"
  { file: 'hero-apartments.jpg', url: 'https://images.unsplash.com/photo-1774124284962-f51970cf2a88', page: 'https://unsplash.com/photos/0LJpa1D4ClA' },
  // Services · Operations card, Residents
  { file: 'residential-midrise.jpg', url: 'https://images.unsplash.com/photo-1600994562666-98dbd6d44e44', page: 'https://unsplash.com/photos/4pYg5OUJUrk' },
  // Services · Compliance card
  { file: 'residential-blocks.jpg', url: 'https://images.unsplash.com/photo-1764514862844-96e727c4bfb8', page: 'https://unsplash.com/photos/jnplW_1dwTM' },
  // About split
  { file: 'residential-palms.jpg', url: 'https://images.unsplash.com/photo-1785188230335-5ed956ad79de', page: 'https://unsplash.com/photos/F7pHobpv5kw' },
];

mkdirSync(DIR, { recursive: true });
let failed = 0;
for (const p of PHOTOS) {
  const dest = join(DIR, p.file);
  if (existsSync(dest) && statSync(dest).size > 40_000) continue;
  const src = `${p.url}?fm=jpg&q=82&w=2400&fit=max`;
  try {
    const res = await fetch(src);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
    console.log(`✓ ${p.file}  (${p.page})`);
  } catch (err) {
    failed++;
    console.error(`✗ ${p.file}: ${err.message}. Download it manually from ${p.page} into ${DIR}/`);
  }
}
if (failed && !PHOTOS.every((p) => existsSync(join(DIR, p.file)))) process.exit(1);
