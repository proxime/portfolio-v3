// Converts new screenshots in public/projects to WebP, so the site can serve them as they are
// instead of going through the hosting's image optimizer (which has a monthly quota).
// Run with `npm run screenshots` after dropping a PNG or JPEG into the folder; the source file is removed.
import { readdir, stat, unlink } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const DIR = "public/projects";
// The details dialog shows a screenshot at most 720 CSS pixels wide; 1600 covers 2x screens.
const MAX_WIDTH = 1600;
// High enough that small interface text stays sharp.
const QUALITY = 90;

const sources = (await readdir(DIR)).filter((file) => /\.(png|jpe?g)$/i.test(file));
if (sources.length === 0) console.log("Nothing to convert.");

for (const file of sources) {
  const source = path.join(DIR, file);
  const target = path.join(DIR, `${path.parse(file).name.toLowerCase()}.webp`);
  await sharp(source)
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(target);
  const [before, after] = await Promise.all([stat(source), stat(target)]);
  await unlink(source);
  console.log(`${file} -> ${path.basename(target)}  ${kb(before.size)} -> ${kb(after.size)}`);
}

function kb(bytes) {
  return `${Math.round(bytes / 1024)} kB`;
}
