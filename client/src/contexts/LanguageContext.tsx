import React, { createContext, useContext, useEffect } from "react";
import { useLocation } from "wouter";
import { getPageSeo, pageLanguage, type PageLanguage } from "@/lib/seo";

type Language = PageLanguage;
interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
}
const LanguageContext = createContext<LanguageContextValue>({
  language: "en",
  setLanguage: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [location, navigate] = useLocation();
  // Wouter's ssrPath and the browser URL use exactly the same locale source.
  // This also covers /tietosuoja and back/forward navigation without a language flash.
  const language = pageLanguage(location);
  useEffect(() => {
    try { localStorage.setItem("redvive_lang", language); } catch {}
    document.documentElement.lang = language;
  }, [language]);
  const setLanguage = (lang: Language) => {
    const pair = getPageSeo(location)?.pair ?? { en: "/", fi: "/fi/" };
    navigate(pair[lang]);
  };
  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
