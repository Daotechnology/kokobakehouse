// Turns full-size source photos into the WebP sizes the page requests.
// Usage: node scripts/optimize-images.mjs <folder with hero.jpg, meat-pie.jpg, ...>
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const sourceDir = process.argv[2];
if (!sourceDir) {
  process.stderr.write('Pass the folder that holds the source photos.\n');
  process.exit(1);
}

const outputDir = path.resolve('public/images');
const jobs = {
  hero: { widths: [640, 1100], aspect: 1, position: 'attention' },
  'meat-pie': { widths: [400, 800], aspect: 4 / 3 },
  'agege-bread': { widths: [400, 800], aspect: 4 / 3 },
  'small-chops': { widths: [400, 800], aspect: 4 / 3 },
  'sausage-roll': { widths: [400, 800], aspect: 4 / 3 },
};

await mkdir(outputDir, { recursive: true });

for (const [name, { widths, aspect, position }] of Object.entries(jobs)) {
  for (const width of widths) {
    const height = Math.round(width / aspect);
    await sharp(path.join(sourceDir, `${name}.jpg`))
      .resize(width, height, { fit: 'cover', position: position ?? 'attention' })
      .webp({ quality: 72 })
      .toFile(path.join(outputDir, `${name}-${width}.webp`));
  }
}
