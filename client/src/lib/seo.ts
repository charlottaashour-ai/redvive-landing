/** Single source of truth for prerendered HTML, SPA metadata, language pairs and sitemap. */
export const SITE_ORIGIN = "https://redvivestudios.com";
export type PageLanguage = "en" | "fi";
export interface PageSeo {
  path: string;
  language: PageLanguage;
  title: string;
  description: string;
  socialDescription?: string;
  pair: { en: string; fi: string };
}

const home = { en: "/", fi: "/fi/" };
const science = { en: "/science", fi: "/fi/tiede" };
const experience = { en: "/experience", fi: "/fi/experience" };
const faq = { en: "/faq", fi: "/fi/faq" };
const privacy = { en: "/privacy", fi: "/tietosuoja" };

export const SEO_PAGES: PageSeo[] = [
  {
    path: home.en, language: "en", pair: home,
    title: "Redvive — Private Red Light Therapy Studios | The Nordics",
    description: "Private, app-run red light therapy studios opening across the Nordics, open 5am–midnight. Join the waitlist and lock in the founding member rate of 39€/month for life — only 99 spots.",
    socialDescription: "Full-body red light recovery, opening across the Nordics. Step into the light.",
  },
  {
    path: home.fi, language: "fi", pair: home,
    title: "redvive — pohjoismaiden ensimmäiset automatisoidut punavalostudiot",
    description: "Yksityiset, sovelluksella toimivat punavalostudiot avataan Pohjoismaissa. Liity jonotuslistalle ja lukitse perustajajäsenen hinta 39 €/kk elinikäisesti — vain 99 paikkaa.",
  },
  {
    path: science.en, language: "en", pair: science,
    title: "The Science — Red Light Therapy | Redvive",
    description: "How 660 nm red light and 850 nm near-infrared light work. Explore photobiomodulation, peer-reviewed studies and the evidence behind red light therapy.",
  },
  {
    path: science.fi, language: "fi", pair: science,
    title: "punavalon tiede — 660 nm & 850 nm | redvive",
    description: "Miten 660 nm:n punavalo ja 850 nm:n lähi-infrapunavalo toimivat? Tutustu fotobiomodulaatioon, vertaisarvioituihin tutkimuksiin ja punavalon vaikutuksiin.",
  },
  {
    path: experience.en, language: "en", pair: experience,
    title: "The Experience — Private Red Light Studio | Redvive",
    description: "A private red light session in 10 minutes. See how app booking, studio access and full-body 660 nm and 850 nm light work at redvive.",
  },
  {
    path: experience.fi, language: "fi", pair: experience,
    title: "kokemus — yksityinen punavalostudio | redvive",
    description: "Yksityinen punavalohetki 10 minuutissa. Näin varaat sovelluksella, pääset studioon ja käytät koko kehon 660 nm:n ja 850 nm:n valoa redvivessä.",
  },
  {
    path: faq.en, language: "en", pair: faq,
    title: "Frequently Asked — Red Light Therapy FAQ | Redvive",
    description: "Answers about red light therapy at redvive: 10-minute sessions, safety, app access and membership. Founding rate €39/month; standard rate €59/month.",
  },
  {
    path: faq.fi, language: "fi", pair: faq,
    title: "usein kysyttyä punavalosta | redvive",
    description: "Vastaukset redviven punavaloa koskeviin kysymyksiin: 10 minuutin käynnit, turvallisuus, sovellus ja jäsenyys. Perustajajäsenyys 39 €/kk, normaalihinta 59 €/kk.",
  },
  {
    path: privacy.en, language: "en", pair: privacy,
    title: "Privacy Policy | Redvive",
    description: "How redvive processes waitlist personal data, manages cookies and protects your privacy. Read about data retention, consent and your GDPR rights.",
  },
  {
    path: privacy.fi, language: "fi", pair: privacy,
    title: "tietosuojaseloste | redvive",
    description: "Miten redvive käsittelee jonotuslistan henkilötietoja ja käyttää evästeitä. Lue tietojen säilytyksestä, suostumuksesta ja GDPR:n mukaisista oikeuksistasi.",
  },
];

export function getPageSeo(path: string): PageSeo | undefined {
  const normalized = path === "/fi" ? "/fi/" : path !== "/" ? path.replace(/\/$/, "") : path;
  return SEO_PAGES.find(page => page.path === (normalized === "/fi" ? "/fi/" : normalized));
}

export function pageLanguage(path: string): PageLanguage {
  return getPageSeo(path)?.language ?? (path === "/fi" || path.startsWith("/fi/") ? "fi" : "en");
}

export function alternateLinks(page: PageSeo) {
  return [
    { hreflang: "en", href: SITE_ORIGIN + page.pair.en },
    { hreflang: "fi", href: SITE_ORIGIN + page.pair.fi },
    { hreflang: "x-default", href: SITE_ORIGIN + page.pair.en },
  ];
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function renderSeoHead(page: PageSeo): string {
  const social = page.socialDescription ?? page.description;
  const metas = [
    ["name", "description", page.description],
    ["property", "og:title", page.title],
    ["property", "og:description", social],
    ["property", "og:url", SITE_ORIGIN + page.path],
    ["property", "og:locale", page.language === "fi" ? "fi_FI" : "en_US"],
    ["name", "twitter:title", page.title],
    ["name", "twitter:description", social],
  ];
  return [
    `<title>${escapeHtml(page.title)}</title>`,
    ...metas.map(([attr, key, value]) => `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`),
    `<link rel="canonical" href="${SITE_ORIGIN}${page.path}" />`,
    ...alternateLinks(page).map(({ hreflang, href }) => `<link rel="alternate" hreflang="${hreflang}" href="${href}" />`),
  ].join("\n    ");
}

export function renderSitemap(): string {
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    SEO_PAGES.map(page => `  <url>\n    <loc>${SITE_ORIGIN}${page.path}</loc>\n` +
      alternateLinks(page).map(({ hreflang, href }) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}" />`).join("\n") +
      '\n  </url>').join("\n") + '\n</urlset>\n';
}
