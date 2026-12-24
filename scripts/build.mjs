import { copyFile, mkdir, readdir, rm } from 'node:fs/promises';
import { basename, dirname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(root, 'dist');

// Rebuild only the generated dist folder inside this project.
if (!output.startsWith(root + sep) || basename(output) !== 'dist') {
  throw new Error('The build output must be the project dist folder.');
}
await rm(output, { recursive: true, force: true });
await mkdir(resolve(output, 'images'), { recursive: true });
await mkdir(resolve(output, 'music'), { recursive: true });

const imageFiles = (await readdir(resolve(root, 'images'), { withFileTypes: true }))
  .filter(file => file.isFile() && /\.(?:jpe?g|png|webp)$/i.test(file.name))
  .map(file => `images/${file.name}`);
const files = ['index.html', 'styles.css', 'app.js', '.nojekyll', 'music/Palayo.mp3', ...imageFiles];

await Promise.all(files.map(file => copyFile(resolve(root, file), resolve(output, file))));
console.log(`Static website built in dist: ${imageFiles.length} photos, the song, and the website files.`);
