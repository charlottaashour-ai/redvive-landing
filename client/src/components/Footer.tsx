/*
 * REDVIVE Footer
 * Style: Dark #0A0303 background, minimal, brand-compliant
 * Logo: White PNG wordmark (CDN) — works perfectly on dark bg
 * i18n: useTranslation() for all copy; privacy link path is language-aware
 */

import { Link } from "wouter";
import { useTranslation } from "@/lib/translations";
import { useLanguage } from "@/contexts/LanguageContext";
import { openWaitlistModal } from "@/lib/scrollToWaitlist";

/*!
 * Instagram and TikTok SVG paths: Tabler Icons, https://github.com/tabler/tabler-icons
 * MIT License — Copyright (c) 2020-2026 Paweł Kuna
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

const LOGO_WHITE =
  "https://d2xsxph8kpxj0f.cloudfront.net/96599177/JqwAwUnbRJPvfQwDrcMJaa/redvive-logo-white_320ba7bd.png";

export default function Footer() {
  const t = useTranslation();
  const { language } = useLanguage();

  const navLinks = language === "fi"
    ? [
        { href: "/fi/", label: "etusivu" },
        { href: "/fi/tiede", label: t("nav.science") },
        { href: "/fi/experience", label: t("nav.experience") },
        { href: "/fi/faq", label: t("nav.faq") },
      ]
    : [
        { href: "/", label: "Home" },
        { href: "/science", label: t("nav.science") },
        { href: "/experience", label: t("nav.experience") },
        { href: "/faq", label: t("nav.faq") },
      ];

  const taglineLines = t("footer.tagline").split("\n");
  const footerCtaLines = t("nav.footer_tagline").split("\n");

  return (
    <footer style={{ backgroundColor: "#0A0303", borderTop: "1px solid rgba(255,249,249,0.06)" }}>
      <div className="container py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <Link href={language === "fi" ? "/fi/" : "/"}>
              <span className="block mb-4 cursor-pointer">
                <img
                  src={LOGO_WHITE}
                  alt="Redvive"
                  className="h-6 w-auto"
                />
              </span>
            </Link>
            <p
              className="text-xs leading-relaxed"
              style={{ color: "rgba(255,249,249,0.35)", fontFamily: "'DM Sans', sans-serif" }}
            >
              {taglineLines.map((line, i) => (
                <span key={i}>{line}{i < taglineLines.length - 1 && <br />}</span>
              ))}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p
              className="text-[0.65rem] font-semibold tracking-[0.18em] uppercase mb-5"
              style={{ color: "#D53E0F", fontFamily: "'DM Sans', sans-serif" }}
            >
              {t("nav.navigate")}
            </p>
            <nav className="flex flex-col gap-3">
              {navLinks.map(({ href, label }) => (
                <Link key={href} href={href}>
                  <span
                    className="text-sm transition-colors duration-200 hover:text-white cursor-pointer"
                    style={{ color: "rgba(255,249,249,0.45)", fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {label}
                  </span>
                </Link>
              ))}
            </nav>
          </div>

          {/* CTA */}
          <div>
            <p
              className="text-[0.65rem] font-semibold tracking-[0.18em] uppercase mb-5"
              style={{ color: "#D53E0F", fontFamily: "'DM Sans', sans-serif" }}
            >
              {t("nav.opening")}
            </p>
            <p
              className="text-sm mb-6"
              style={{ color: "rgba(255,249,249,0.45)", fontFamily: "'DM Sans', sans-serif", lineHeight: 1.6 }}
            >
              {footerCtaLines.map((line, i) => (
                <span key={i}>{line}{i < footerCtaLines.length - 1 && <br />}</span>
              ))}
            </p>
            <button className="btn-primary text-xs" onClick={openWaitlistModal("footer")}>
              {t("nav.reserve")}
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,249,249,0.06)" }}
        >
          <div>
            <p className="text-[0.6rem] leading-relaxed mb-3 max-w-lg" style={{ color: "rgba(255,249,249,0.25)", fontFamily: "'DM Sans', sans-serif" }}>
              {t("compliance.footer")}
            </p>
            <p className="text-xs" style={{ color: "rgba(255,249,249,0.2)", fontFamily: "'DM Sans', sans-serif" }}>
              {t("footer.copyright")}
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0 self-start md:self-auto">
            <Link
              href={t("footer.privacy_path")}
              className="inline-flex min-h-11 items-center text-xs text-[#FFF9F9]/55 transition-colors duration-200 hover:text-[#FFF9F9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D53E0F]"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {t("footer.privacy")}
            </Link>
            <a
              href="https://www.instagram.com/redvivestudios"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center text-[#FFF9F9]/80 transition-colors duration-200 hover:text-[#D53E0F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D53E0F]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4l0 -10" />
                <path d="M8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 0 0 -7 0" />
                <path d="M17 7v.01" />
              </svg>
            </a>
            <a
              href="https://www.tiktok.com/@redvivestudios"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              title="TikTok"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center text-[#FFF9F9]/80 transition-colors duration-200 hover:text-[#D53E0F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D53E0F]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M21 7.917v4.034a9.948 9.948 0 0 1 -5 -1.951v4.5a6.5 6.5 0 1 1 -8 -6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
