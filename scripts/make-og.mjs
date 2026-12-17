// One-off: builds public/og.png (1200 by 630) from a screenshot (text uses the system sans font if Geist is not installed). Run with `node scripts/make-og.mjs`.
import sharp from 'sharp';

const width = 1200;
const height = 630;
const shot = await sharp('src/assets/screenshots/main.png')
  .resize({ width: 520, height: 390, fit: 'cover', position: 'left top' })
  .png()
  .toBuffer();

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <rect width="100%" height="100%" fill="#181818"/>
  <text x="64" y="250" font-family="Geist, Arial, sans-serif" font-size="72" font-weight="600" fill="#FFFFFF">Gophershell</text>
  <text x="64" y="320" font-family="Geist, Arial, sans-serif" font-size="32" fill="#9B9B9B">An SSH client for</text>
  <text x="64" y="364" font-family="Geist, Arial, sans-serif" font-size="32" fill="#9B9B9B">Linux and Windows</text>
  <text x="64" y="430" font-family="Geist, Arial, sans-serif" font-size="28" fill="#1FC3E8">Free and open source</text>
</svg>`;

await sharp(Buffer.from(svg))
  .composite([{ input: shot, left: 620, top: 120 }])
  .png()
  .toFile('public/og.png');
console.log('public/og.png written');
