// Prepares web-ready copies of the studio's original photographs.
// Usage: node scripts/prepare-images.mjs  (reads ./originals, writes ./public/images and ./app)
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const originals = path.join(root, "originals");
const workDir = path.join(root, "public/images/work");
const compareDir = path.join(root, "public/images/compare");

await mkdir(workDir, { recursive: true });
await mkdir(compareDir, { recursive: true });

const files = (await readdir(originals)).filter((f) => /\.jpe?g$/i.test(f));

// Single photographs delivered on a plain album border: trim the border so they crop cleanly.
// Files with a studio logo strip under the photo are cut above the logo first.
const trimBorder = new Set(["06.jpg", "11.jpg", "18.jpg"]);
const logoStrip = new Set(["11.jpg", "18.jpg"]);

for (const file of files) {
  let input = path.join(originals, file);
  if (logoStrip.has(file)) {
    const { width, height } = await sharp(input).metadata();
    input = await sharp(input).extract({ left: 0, top: 0, width, height: Math.round(height * 0.84) }).toBuffer();
  }
  const image = sharp(input).rotate();
  if (trimBorder.has(file)) image.trim({ threshold: 40 });
  await image
    .resize({ width: 2000, withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(workDir, file.toLowerCase()));
}

const compareSource = path.join(originals, "16.jpg");
const compareSize = { width: 1600, height: 2000 };

await sharp(compareSource)
  .resize(compareSize)
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(compareDir, "after.jpg"));

// A simulated "straight out of camera" look: flat contrast, muted colour, slight cast.
await sharp(compareSource)
  .resize(compareSize)
  .modulate({ saturation: 0.5, brightness: 0.9, hue: -8 })
  .linear([0.8, 0.8, 0.86], [18, 20, 26])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(compareDir, "before.jpg"));

const ogWidth = 1200;
const ogHeight = 630;
const overlay = Buffer.from(`
<svg width="${ogWidth}" height="${ogHeight}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#0D0D0D" stop-opacity="0.92"/>
      <stop offset="0.55" stop-color="#0D0D0D" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#0D0D0D" stop-opacity="0.1"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <text x="72" y="270" font-family="Georgia, 'Times New Roman', serif" font-size="88" fill="#F5F0E8" letter-spacing="2">Vizha Studio</text>
  <rect x="74" y="305" width="64" height="2" fill="#C9A96E"/>
  <text x="72" y="370" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="40" fill="#C9A96E">Every Frame. A Timeless Story.</text>
  <text x="74" y="540" font-family="Helvetica, Arial, sans-serif" font-size="20" fill="#A3A3A3" letter-spacing="6">WEDDINGS · PORTRAITS · CELEBRATIONS</text>
</svg>`);

await sharp(path.join(originals, "21.jpg"))
  .resize(ogWidth, ogHeight, { fit: "cover", position: "north" })
  .composite([{ input: overlay }])
  .jpeg({ quality: 85, mozjpeg: true })
  .toFile(path.join(root, "app/opengraph-image.jpg"));

console.log(`Prepared ${files.length} photographs, comparison pair and Open Graph image.`);
