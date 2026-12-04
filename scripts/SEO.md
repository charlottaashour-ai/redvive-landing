# Localized static HTML

`pnpm build` builds the Vite browser bundle, builds a temporary React SSR bundle, renders the existing components for all ten public URLs, then removes the SSR bundle. The site remains a static frontend; no runtime SSR service or new backend is required.

`client/src/lib/seo.ts` is the single source for page titles, descriptions, language pairs, canonicals, Open Graph locales, Twitter metadata and the generated sitemap. The runtime metadata manager and URL-derived language context use the same source so client-side navigation remains consistent with the raw HTML.

## Route output

`/` produces `dist/public/index.html`. `/fi/` produces `dist/public/fi/index.html`. Other routes produce files such as `dist/public/faq.html` and `dist/public/fi/faq.html`, served through explicit Vercel rewrites. Unknown paths have no rewrite and receive the generated `404.html` with HTTP 404. The standalone production static server has equivalent known-route and 404 handling.

The Finnish privacy URL remains `/tietosuoja`, paired with `/privacy`. `/fi/science` and `/fi/science/` redirect with HTTP 301 to `/fi/tiede`. `/fi` redirects with HTTP 301 to `/fi/`.

Generated HTML filenames are not public page URLs. All ten aliases, including `/index.html`, `/fi/index.html` and `/fi/faq.html`, redirect with HTTP 301 to their canonical clean URLs before the app loads. This prevents a file alias from serving a page in raw HTML and then becoming a client-side 404/noindex after hydration. Add the corresponding alias redirect whenever a new page is added.

## Preservation and no-JavaScript behavior

Prerendering replaces only route-specific SEO fields and the empty root. Existing Consent Mode, Cookiebot, Meta Pixel scripts, font loading and image URLs remain intact. `hydrateRoot` attaches the current app to the prerendered markup. Normal load/reveal animation timing is unchanged.

A scoped `noscript` stylesheet removes the page-load overlay and reveals hero/section content when scripts are disabled. FAQ answers are always present in HTML, remain collapsed until clicked with JavaScript, and are readable without JavaScript. The existing modal-only waitlist still requires JavaScript; prerendering does not introduce a no-JavaScript signup endpoint.

## Validation

`pnpm check` checks TypeScript. `pnpm build` runs `scripts/check-build.mjs` after prerendering. The guard checks all generated HTML for unresolved Vite placeholders, real page content, ten complete route metadata sets, reciprocal HTML/sitemap alternates, correct OG URLs/locales, plain robots.txt content and a noindex 404.

For a production-equivalent local HTTP preview, run `PORT=3100 pnpm start` after building. Vite's development server is intentionally client-rendered and is not the raw-HTML/status-code verification target.

For any future new public page, add its metadata/pair to the shared map, register its React route, and add the corresponding explicit Vercel rewrite. Never restore the blanket index.html rewrite; it would reintroduce mixed metadata and soft 404s. Keep `client/public/sitemap.xml` synchronized with the shared map when changing URLs; the deployment sitemap is regenerated at every build.
