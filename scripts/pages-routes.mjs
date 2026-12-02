import { readFile, writeFile, mkdir } from 'node:fs/promises';
const html = await readFile('dist-pages/index.html', 'utf8');
for (const route of ['models', 'assurance', 'about', 'contact', 'privacy', 'legal', 'sitemap', 'visual']) {
  await mkdir(`dist-pages/${route}`, { recursive: true });
  await writeFile(`dist-pages/${route}/index.html`, html);
}
await writeFile('dist-pages/404.html', html);
await writeFile('dist-pages/.nojekyll', '');
