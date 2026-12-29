// Makes the small version of every project's first screenshot, used on the project cards.
// Full-size screenshots there cost the browser enough decoding time to make the first scroll stutter.
// Runs before every build and at the end of `npm run screenshots`; files that are up to date are skipped.
import { mkdir, readdir, stat, unlink } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { projectMedia } from "../src/content/project-media.ts";

const DIR = "public/projects";
const THUMBS = path.join(DIR, "thumbs");
// Has to match the 800w entry of srcSet in ProjectCards.tsx.
const WIDTH = 800;
const QUALITY = 85;

const wanted = Object.values(projectMedia).flatMap(({ images }) => (images?.[0] ? [path.basename(images[0])] : []));
await mkdir(THUMBS, { recursive: true });

for (const file of wanted) {
  const source = path.join(DIR, file);
  const target = path.join(THUMBS, file);
  if ((await modified(target)) >= (await stat(source)).mtimeMs) continue;
  await sharp(source).resize({ width: WIDTH, withoutEnlargement: true }).webp({ quality: QUALITY }).toFile(target);
  console.log(`thumbnail: ${file}`);
}

// Thumbnails of screenshots that no longer open any card.
for (const file of await readdir(THUMBS)) {
  if (!wanted.includes(file)) await unlink(path.join(THUMBS, file));
}

/** Time of the last change, or 0 for a file that does not exist yet. */
async function modified(file) {
  try {
    return (await stat(file)).mtimeMs;
  } catch {
    return 0;
  }
}
