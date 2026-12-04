import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";
export { SEO_PAGES, renderSeoHead, renderSitemap } from "./lib/seo";

/** Render the actual page components; no browser, network request or consent execution. */
export function render(path: string): string {
  return renderToString(<Router ssrPath={path}><App /></Router>);
}
