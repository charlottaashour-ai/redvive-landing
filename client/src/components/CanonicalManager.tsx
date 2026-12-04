/** Keeps the prerendered metadata correct during client-side navigation. */
import { useEffect } from "react";
import { useLocation } from "wouter";
import { alternateLinks, getPageSeo, pageLanguage, SITE_ORIGIN } from "@/lib/seo";

export default function CanonicalManager() {
  const [location] = useLocation();

  useEffect(() => {
    const page = getPageSeo(location);
    document.documentElement.lang = pageLanguage(location);
    document.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang]').forEach(el => el.remove());
    const setMeta = (attribute: "name" | "property", key: string, value: string) => {
      const matches = Array.from(document.querySelectorAll<HTMLMetaElement>(`meta[${attribute}="${key}"]`));
      const element = matches.shift() ?? document.createElement("meta");
      matches.forEach(el => el.remove());
      element.setAttribute(attribute, key);
      element.content = value;
      if (!element.parentNode) document.head.appendChild(element);
    };
    if (!page) {
      document.title = "Page not found | Redvive";
      setMeta("name", "robots", "noindex");
      document.querySelectorAll('meta[name="description"], meta[property^="og:"], meta[name^="twitter:"]').forEach(el => el.remove());
      return;
    }
    document.querySelectorAll('meta[name="robots"]').forEach(el => el.remove());
    document.title = page.title;
    const social = page.socialDescription ?? page.description;
    setMeta("name", "description", page.description);
    setMeta("property", "og:title", page.title);
    setMeta("property", "og:description", social);
    setMeta("property", "og:url", SITE_ORIGIN + page.path);
    setMeta("property", "og:locale", page.language === "fi" ? "fi_FI" : "en_US");
    setMeta("name", "twitter:title", page.title);
    setMeta("name", "twitter:description", social);
    const canonical = document.createElement("link");
    canonical.rel = "canonical";
    canonical.href = SITE_ORIGIN + page.path;
    document.head.appendChild(canonical);
    alternateLinks(page).forEach(({ hreflang, href }) => {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = hreflang;
      link.href = href;
      document.head.appendChild(link);
    });
  }, [location]);

  return null;
}
