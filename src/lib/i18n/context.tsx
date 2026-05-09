"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import en from "./en";
import zh from "./zh";

type Locale = "en" | "zh";

type TranslationValue =
  | string
  | string[]
  | { q: string; a: string }[]
  | { [key: string]: TranslationValue };

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
  dict: <T = unknown>(key: string) => T | undefined;
  isZh: boolean;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function getNestedValue(obj: Record<string, unknown>, path: string): unknown {
  const keys = path.split(".");
  let current: unknown = obj;
  for (const key of keys) {
    if (current && typeof current === "object" && key in current) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return undefined;
    }
  }
  return current;
}

const dictionaries: Record<Locale, Record<string, unknown>> = {
  en: en as unknown as Record<string, unknown>,
  zh: zh as unknown as Record<string, unknown>,
};

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("filemagic-locale") as Locale | null;
    if (saved === "en" || saved === "zh") {
      setLocaleState(saved);
    }
    setMounted(true);
  }, []);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem("filemagic-locale", newLocale);
  }, []);

  const t = useCallback(
    (key: string): string => {
      const dict = dictionaries[locale] || dictionaries.en;
      const value = getNestedValue(dict, key);
      if (typeof value === "string") return value;
      const fallback = getNestedValue(dictionaries.en, key);
      if (typeof fallback === "string") return fallback;
      return key;
    },
    [locale]
  );

  const dict = useCallback(
    <T = unknown>(key: string): T | undefined => {
      const d = dictionaries[locale] || dictionaries.en;
      return getNestedValue(d, key) as T | undefined;
    },
    [locale]
  );

  // Set <html lang> and prevent hydration mismatch
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  if (!mounted) {
    return (
      <I18nContext.Provider value={{ locale: "en", setLocale, t, dict, isZh: false }}>
        {children}
      </I18nContext.Provider>
    );
  }

  return (
    <I18nContext.Provider value={{ locale, setLocale, t, dict, isZh: locale === "zh" }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
