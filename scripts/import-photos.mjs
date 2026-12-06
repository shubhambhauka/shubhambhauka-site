// Crops originals from ../for-website into src/assets/images (EXIF/GPS stripped).
// Both site photos use the black-and-white portrait (DP.jpg), per Shubham's preference.
// Usage: node scripts/import-photos.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const src = (n) => fileURLToPath(new URL(`../../for-website/${n}`, import.meta.url));
const dst = (n) => fileURLToPath(new URL(`../src/assets/images/${n}`, import.meta.url));

// Main profile (avatar, link page, share image): square crop around the head, greyscale.
await sharp(src('DP.jpg'))
  .extract({ left: 230, top: 10, width: 760, height: 760 })
  .resize(800, 800)
  .greyscale()
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(dst('profile.jpg'));

// About page: portrait crop of the same photo.
await sharp(src('DP.jpg'))
  .extract({ left: 150, top: 0, width: 910, height: 1138 })
  .resize(720, 900)
  .greyscale()
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(dst('about.jpg'));

console.log('Photos imported.');
