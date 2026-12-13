import { access, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const pages = (await readdir(dist)).filter(file=>file.endsWith('.html')).sort();
const errors = [];
const warnings = [];
const checks = [];

const record = (ok, label, severity = 'error') => {
  checks.push({ ok, label });
  if (!ok) (severity === 'warning' ? warnings : errors).push(label);
};

const contentOf = path => readFile(resolve(dist, path), 'utf8');

for (const page of pages) {
  const html = await contentOf(page);
  const prefix = `${page}:`;
  record(/<html[^>]+lang="[^"]+"/i.test(html), `${prefix} idioma declarado`);
  record(/<title>[^<]{10,70}<\/title>/i.test(html), `${prefix} título presente y con longitud razonable`);
  record(/<meta\s+name="description"\s+content="[^"]{50,170}"/i.test(html), `${prefix} descripción presente y con longitud razonable`);
  record(/<meta\s+name="robots"[^>]+index,follow/i.test(html), `${prefix} directiva de indexación`);
  record(/<link\s+rel="canonical"\s+href="https:\/\/[^\"]+"/i.test(html), `${prefix} URL canónica absoluta`);
  record(/property="og:title"/i.test(html) && /property="og:image"/i.test(html), `${prefix} Open Graph completo`);
  record(/name="twitter:card"/i.test(html), `${prefix} Twitter Card`);
  record((html.match(/<h1\b/gi) || []).length === 1, `${prefix} exactamente un H1`);

  const schemas = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  record(schemas.length > 0, `${prefix} datos estructurados JSON-LD`);
  for (const [index, match] of schemas.entries()) {
    try { JSON.parse(match[1]); }
    catch { record(false, `${prefix} JSON-LD ${index + 1} válido`); }
  }

  for (const match of html.matchAll(/<(?:img|source)[^>]+(?:src|srcset)="([^"\s,]+)[^"]*"/gi)) {
    const source = match[1].split('?')[0];
    if (/^(?:https?:|data:|\/\/)/.test(source)) continue;
    try { await access(resolve(dist, source)); }
    catch { record(false, `${prefix} recurso local existente: ${source}`); }
  }

  for (const image of html.matchAll(/<img\b[^>]*>/gi)) {
    record(/\salt="[^"]*"/i.test(image[0]), `${prefix} imagen con atributo alt`, 'warning');
  }
}

const robots = await contentOf('robots.txt');
const sitemap = await contentOf('sitemap.xml');
const llms = await contentOf('llms.txt');
const origin = 'https://www.drdanielmedina.com/';
for (const page of pages) {
  const url = origin + (page === 'index.html' ? '' : page.slice(0, -5));
  const html = await contentOf(page);
  record(html.includes(`rel="canonical" href="${url}"`) && sitemap.includes(`<loc>${url}</loc>`), `${page} dominio y sitemap coinciden`);
  record(!/<details\b[^>]*\sopen\b/i.test(html), `${page} acordeones cerrados al inicio`);
}
record(robots.includes(origin+'sitemap.xml') && llms.includes(origin+'sitemap.xml'), 'SEO y GEO apuntan al dominio oficial');
record(/User-agent:\s*\*/i.test(robots) && /Sitemap:\s*https:\/\//i.test(robots), 'robots.txt anuncia el sitemap');
record(/<urlset[\s>]/i.test(sitemap) && (sitemap.match(/<loc>/g) || []).length >= pages.length, 'sitemap.xml contiene las páginas públicas');
record(/^#\s+Dr\. Daniel Medina/m.test(llms), 'llms.txt identifica al doctor');
record(/##\s+Fuentes canónicas/i.test(llms), 'llms.txt incluye fuentes canónicas');
record(/La información del sitio es educativa/i.test(llms), 'llms.txt conserva el aviso médico');

const report = [
  '# Auditoría semanal SEO y GEO',
  '',
  `Resultado: ${errors.length ? 'FALLÓ' : 'APROBADO'}`,
  `Comprobaciones: ${checks.length}`,
  `Errores: ${errors.length}`,
  `Advertencias: ${warnings.length}`,
  '',
  '## Comprobaciones',
  ...checks.map(check => `- ${check.ok ? '✅' : '❌'} ${check.label}`),
  ...(warnings.length ? ['', '## Advertencias', ...warnings.map(item => `- ${item}`)] : []),
  ...(errors.length ? ['', '## Errores', ...errors.map(item => `- ${item}`)] : []),
  ''
].join('\n');

await writeFile(resolve(root, 'seo-geo-report.md'), report);
console.log(report);
if (errors.length) process.exitCode = 1;
