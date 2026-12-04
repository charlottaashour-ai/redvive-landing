import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const output = 'dist/public';
function htmlFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const filename = path.join(directory, entry.name);
    return entry.isDirectory() ? htmlFiles(filename) : entry.name.endsWith('.html') ? [filename] : [];
  });
}
for (const filename of htmlFiles(output)) {
  const html = readFileSync(filename, 'utf8');
  const leftovers = html.match(/%VITE_[A-Z0-9_]+%/g);
  assert(!leftovers, `Unsubstituted Vite placeholders in ${filename}: ${leftovers}`);
  assert(html.includes('<h1'), `Missing prerendered content in ${filename}`);
}
const sitemap = readFileSync(path.join(output, 'sitemap.xml'), 'utf8');
const entries = Array.from(sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g));
assert.equal(entries.length, 10, 'The sitemap must contain all ten localized routes');
for (const [, entry] of entries) {
  const url = entry.match(/<loc>(.*?)<\/loc>/)?.[1];
  assert(url, 'Sitemap entry needs a URL');
  const route = new URL(url).pathname;
  const filename = route === '/' ? 'index.html' : route.endsWith('/') ? route.slice(1) + 'index.html' : route.slice(1) + '.html';
  const html = readFileSync(path.join(output, filename), 'utf8');
  const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1];
  assert(head, `Missing head in ${route}`);
  assert.equal((head.match(/<title>/g) ?? []).length, 1, `Duplicate title: ${route}`);
  const language = route.startsWith('/fi/') || route === '/tietosuoja' ? 'fi' : 'en';
  assert(html.includes(`<html lang="${language}">`), `Wrong raw HTML language: ${route}`);
  assert(head.includes(`<link rel="canonical" href="${url}" />`), `Wrong canonical: ${route}`);
  assert.equal((head.match(/rel="canonical"/g) ?? []).length, 1, `Duplicate canonical: ${route}`);
  assert.equal((head.match(/hreflang=/g) ?? []).length, 3, `Wrong hreflang count: ${route}`);
  const alternates = Array.from(entry.matchAll(/<xhtml:link rel="alternate" hreflang="(.*?)" href="(.*?)"/g));
  assert.equal(alternates.length, 3, `Incomplete sitemap alternates: ${route}`);
  for (const [, lang, href] of alternates) {
    assert(head.includes(`hreflang="${lang}" href="${href}"`), `HTML/sitemap alternate mismatch: ${route}`);
  }
  for (const [attribute, key] of [
    ['name', 'description'], ['property', 'og:title'], ['property', 'og:description'],
    ['property', 'og:url'], ['property', 'og:locale'], ['name', 'twitter:title'], ['name', 'twitter:description'],
  ]) {
    const matches = Array.from(head.matchAll(new RegExp(`<meta ${attribute}="${key}" content="([^\"]+)"`, 'g')));
    assert.equal(matches.length, 1, `Missing/duplicate ${key}: ${route}`);
    if (key === 'og:url') assert.equal(matches[0][1], url, `Wrong OG URL: ${route}`);
    if (key === 'og:locale') assert.equal(matches[0][1], language === 'fi' ? 'fi_FI' : 'en_US');
  }
}
assert(!sitemap.includes('/fi/science'), 'Stale Finnish science alias in sitemap');
assert.equal(readFileSync(path.join(output, 'robots.txt'), 'utf8'), 'User-agent: *\nAllow: /\nSitemap: https://redvivestudios.com/sitemap.xml\n');
const notFound = readFileSync(path.join(output, '404.html'), 'utf8');
assert(notFound.includes('name="robots" content="noindex"'), '404 needs noindex');
assert(!notFound.includes('rel="canonical"') && !notFound.includes('hreflang='), '404 must not claim a real page URL');
console.log('✓ All HTML is prerendered; no unsubstituted Vite placeholders.');
console.log('✓ Ten localized metadata sets, reciprocal hreflang, sitemap, robots.txt and noindex 404 verified.');
