"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Lang = "pt" | "en";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "pt",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("pt");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get("lang");
    if (fromQuery === "en" || fromQuery === "pt") {
      setLangState(fromQuery);
      window.localStorage.setItem("lang", fromQuery);
      document.documentElement.lang = fromQuery === "en" ? "en" : "pt-BR";
      return;
    }
    const saved = window.localStorage.getItem("lang");
    if (saved === "en" || saved === "pt") {
      setLangState(saved);
      document.documentElement.lang = saved === "en" ? "en" : "pt-BR";
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    window.localStorage.setItem("lang", next);
    document.documentElement.lang = next === "en" ? "en" : "pt-BR";
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
