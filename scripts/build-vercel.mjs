// Production metadata is shared by all deployments. Only local links need clean URLs.
import { readFile, readdir, writeFile } from 'node:fs/promises';
const dist = new URL('../dist/', import.meta.url);
for (const name of await readdir(dist)) {
  if (!name.endsWith('.html')) continue;
  const file = new URL(name, dist);
  const data = await readFile(file, 'utf8');
  const updated = data.replace(/href="([a-z0-9-]+)\.html(?=["?#])/g,
    (_, slug) => 'href="/' + (slug === 'index' ? '' : slug));
  await writeFile(file, updated);
}
