// Generates favicon set, app icons and the Open Graph image into public/.
// Run: npm run assets   (re-run after changing name/role/colours below)
import sharp from 'sharp';
import { writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const ACCENT = '#1f4fa8';
const INK = '#11161f';
const PAPER = '#fbfaf7';
const out = new URL('../public/', import.meta.url);
await mkdir(out, { recursive: true });
const p = (name) => fileURLToPath(new URL(name, out));

const serif = "Georgia, 'Times New Roman', serif";
const sans = "'Segoe UI', Arial, Helvetica, sans-serif";

// Monogram icon
const icon = (size, radius) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="${radius}" fill="${ACCENT}"/>
  <text x="256" y="340" text-anchor="middle" font-family="${serif}" font-weight="700" font-size="232" fill="#fff">SB</text>
</svg>`;

await writeFile(new URL('favicon.svg', out), icon(512, 112));
await sharp(Buffer.from(icon(512, 0))).resize(180).png().toFile(p('apple-touch-icon.png'));
await sharp(Buffer.from(icon(512, 0))).resize(192).png().toFile(p('icon-192.png'));
await sharp(Buffer.from(icon(512, 0))).resize(512).png().toFile(p('icon-512.png'));

// favicon.ico: a 32×32 PNG wrapped in an ICO container
const png32 = await sharp(Buffer.from(icon(512, 112))).resize(32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6); header.writeUInt8(32, 7); header.writeUInt8(0, 8); header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
header.writeUInt32LE(png32.length, 14); header.writeUInt32LE(22, 18);
await writeFile(new URL('favicon.ico', out), Buffer.concat([header, png32]));

// Open Graph image 1200×630
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPER}"/>
  <rect x="0" y="0" width="16" height="630" fill="${ACCENT}"/>
  <circle cx="1040" cy="120" r="300" fill="${ACCENT}" opacity="0.06"/>
  <rect x="96" y="96" width="120" height="120" rx="60" fill="${ACCENT}"/>
  <text x="156" y="176" text-anchor="middle" font-family="${serif}" font-weight="700" font-size="54" fill="#fff">SB</text>
  <text x="96" y="330" font-family="${serif}" font-weight="700" font-size="92" fill="${INK}">Shubham Bhauka</text>
  <text x="96" y="400" font-family="${sans}" font-weight="600" font-size="36" fill="${ACCENT}">Chartered Accountant · Bengaluru</text>
  <text x="96" y="470" font-family="${sans}" font-size="32" fill="#5b616b">Finance · Tax · Markets · Economics · Ideas</text>
  <text x="96" y="560" font-family="${sans}" font-weight="600" font-size="28" fill="${INK}">shubhambhauka.com</text>
</svg>`;
// If a profile photo exists, place it in a circle on the right of the OG image.
import { existsSync } from 'node:fs';
const photoPath = fileURLToPath(new URL('../src/assets/images/profile.jpg', import.meta.url));
const layers = [];
if (existsSync(photoPath)) {
  const d = 360;
  const mask = Buffer.from(`<svg width="${d}" height="${d}"><circle cx="${d / 2}" cy="${d / 2}" r="${d / 2}" fill="#fff"/></svg>`);
  const ring = Buffer.from(`<svg width="${d + 16}" height="${d + 16}"><circle cx="${(d + 16) / 2}" cy="${(d + 16) / 2}" r="${(d + 16) / 2}" fill="${ACCENT}"/></svg>`);
  const photo = await sharp(photoPath).resize(d, d).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
  layers.push({ input: ring, left: 1200 - 96 - d - 8, top: 135 - 8 }, { input: photo, left: 1200 - 96 - d, top: 135 });
}
// Name: use the traced signature (src/components/ui/signature-path.ts) if present, else two-line serif.
import { readFileSync } from 'node:fs';
const sigFile = fileURLToPath(new URL('../src/components/ui/signature-path.ts', import.meta.url));
let nameMarkup =
  `<text x="96" y="215" font-family="${serif}" font-weight="700" font-size="92" fill="${INK}">Shubham</text>` +
  `<text x="96" y="315" font-family="${serif}" font-weight="700" font-size="92" fill="${INK}">Bhauka</text>`;
if (existsSync(sigFile)) {
  const s = readFileSync(sigFile, 'utf8');
  const vb = s.match(/viewBox: "([^"]+)"/)[1];
  const sd = s.match(/d: "([^"]+)"/)[1];
  const [, , vw, vh] = vb.split(' ').map(Number);
  const w = 600, h = Math.round((w * vh) / vw);
  nameMarkup = `<svg x="84" y="${330 - h}" width="${w}" height="${h}" viewBox="${vb}"><path d="${sd}" fill="${INK}" stroke="${INK}" stroke-width="16" stroke-linejoin="round"/></svg>`;
}
const ogSvg = layers.length
  ? og
      .replace(/<rect x="96" y="96"[\s\S]*?SB<\/text>/, '')
      .replace(/<text x="96" y="330"[^>]*>Shubham Bhauka<\/text>/, nameMarkup)
  : og;
await sharp(Buffer.from(ogSvg)).composite(layers).png({ compressionLevel: 9 }).toFile(p('og.png'));

console.log('Assets written to public/');
