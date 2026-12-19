"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "motion/react";
import { Lang, PAGE_TITLES } from "@/data/translations";

interface LanguageContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "vi",
  setLang: () => {},
});

const STORAGE_KEY = "tinhlua_lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("vi");
  const pathname = usePathname() || "/";

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved && (saved === "vi" || saved === "en" || saved === "ja" || saved === "zh")) {
        setLangState(saved);
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const titleDict = PAGE_TITLES[normalizedPath] ?? PAGE_TITLES["/"];
    if (titleDict?.[lang]) {
      document.title = titleDict[lang];
    }
  }, [lang, pathname]);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
