// One-off: crops originals from ../for-website into src/assets/images (EXIF/GPS stripped).
// Usage: node scripts/import-photos.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const src = (n) => fileURLToPath(new URL(`../../for-website/${n}`, import.meta.url));
const dst = (n) => fileURLToPath(new URL(`../src/assets/images/${n}`, import.meta.url));

// Main profile: square crop centred on the face of the colour photo.
await sharp(src('1080x1080.jpg'))
  .extract({ left: 370, top: 170, width: 820, height: 820 })
  .resize(800, 800)
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(dst('profile.jpg'));

// About page: black-and-white side profile, portrait crop.
await sharp(src('DP.jpg'))
  .extract({ left: 150, top: 0, width: 910, height: 1138 })
  .resize(720, 900)
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(dst('about.jpg'));

console.log('Photos imported.');
