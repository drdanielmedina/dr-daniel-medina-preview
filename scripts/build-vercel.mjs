// Change only the deployment copy. GitHub Pages keeps its own public URLs.
import { readFile, readdir, writeFile } from 'node:fs/promises';
const site = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
if (!site) throw new Error('Set SITE_URL or enable Vercel system environment variables.');
const origin = new URL(site.includes('://') ? site : 'https://' + site).origin;
const base = 'https://manumanuel-max.github.io/dr-daniel-medina-preview/';
const dist = new URL('../dist/', import.meta.url);
for (const name of await readdir(dist)) {
  if (!/\.(html|xml|txt)$/.test(name)) continue;
  const file = new URL(name, dist);
  const data = await readFile(file, 'utf8');
  const updated = data.replaceAll(base, origin + '/')
    .replaceAll(origin + '/index.html', origin + '/')
    .replaceAll(origin + '/otros-procedimientos.html', origin + '/otros-procedimientos')
    .replaceAll(origin + '/trayectoria.html', origin + '/trayectoria')
    .replaceAll('-bogota.html', '-bogota');
  await writeFile(file, updated);
}
