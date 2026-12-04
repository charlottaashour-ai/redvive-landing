import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { render, SEO_PAGES, renderSeoHead, renderSitemap } from '../dist/ssr/entry-server.js';

const output = path.resolve('dist/public');
const template = readFileSync(path.join(output, 'index.html'), 'utf8');
// Replace only SEO fields. Consent Mode, Cookiebot, Meta Pixel, fonts and assets are untouched.
const base = template
  .replace(/<title>[\s\S]*?<\/title>/gi, '')
  .replace(/<meta\s+(?:name="(?:description|twitter:title|twitter:description)"|property="(?:og:title|og:description|og:url|og:locale)")[^>]*>/gi, '')
  .replace(/<link\s+[^>]*rel="(?:canonical|alternate)"[^>]*>/gi, '');

function documentFor(route, head, language) {
  const markup = render(route);
  if (!markup.includes('<h1') || markup.includes('Something went wrong')) {
    throw new Error(`Prerender failed to produce a real page: ${route}`);
  }
  return base.replace(/<html lang="[^"]*">/, `<html lang="${language}">`)
    .replace('</head>', `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
}

for (const page of SEO_PAGES) {
  const filename = page.path === '/' ? 'index.html' : page.path.endsWith('/') ? page.path.slice(1) + 'index.html' : page.path.slice(1) + '.html';
  const destination = path.join(output, filename);
  mkdirSync(path.dirname(destination), { recursive: true });
  writeFileSync(destination, documentFor(page.path, renderSeoHead(page), page.language));
  console.log(`Prerendered ${page.path} → ${filename} (${page.language})`);
}
writeFileSync(path.join(output, '404.html'), documentFor('/404', '<title>Page not found | Redvive</title>\n    <meta name="robots" content="noindex" />', 'en'));
writeFileSync(path.join(output, 'sitemap.xml'), renderSitemap());
// The SSR bundle is build-only and never part of the public deployment.
rmSync(path.resolve('dist/ssr'), { recursive: true, force: true });
console.log('Prerendered 10 localized pages, custom 404 and reciprocal sitemap.');
