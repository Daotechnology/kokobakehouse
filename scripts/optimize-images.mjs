// Turns full-size source photos into the WebP sizes the page requests.
// Usage: node scripts/optimize-images.mjs <folder with hero.jpg, meat-pie.jpg, ...>
import { mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const sourceDir = process.argv[2];
if (!sourceDir) {
  process.stderr.write('Pass the folder that holds the source photos.\n');
  process.exit(1);
}

const outputDir = path.resolve('public/images');
const jobs = [
  // The hero source is a tall phone photo; this band is the one that is pies from edge to edge.
  {
    output: 'hero-wide',
    source: 'hero.jpg',
    extract: { left: 0, top: 1100, width: 2268, height: 1276 },
    widths: [1280, 1920],
    aspect: 16 / 9,
    quality: 68,
  },
  { output: 'hero-tall', source: 'hero.jpg', widths: [600, 900], aspect: 2 / 3, quality: 68 },
  { output: 'meat-pie', source: 'meat-pie.jpg', widths: [400, 800], aspect: 4 / 3 },
  { output: 'agege-bread', source: 'agege-bread.jpg', widths: [400, 800], aspect: 4 / 3 },
  { output: 'small-chops', source: 'small-chops.jpg', widths: [400, 800], aspect: 4 / 3 },
  { output: 'sausage-roll', source: 'sausage-roll.jpg', widths: [400, 800], aspect: 4 / 3 },
];

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });

for (const { output, source, extract, widths, aspect, quality = 72 } of jobs) {
  for (const width of widths) {
    const image = sharp(path.join(sourceDir, source));
    if (extract) image.extract(extract);
    await image
      .resize(width, Math.round(width / aspect), { fit: 'cover', position: 'attention' })
      .webp({ quality })
      .toFile(path.join(outputDir, `${output}-${width}.webp`));
  }
}
