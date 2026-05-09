"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import en from "./en";
import zh from "./zh";
import ja from "./ja";
import ko from "./ko";
import es from "./es";

export type Locale = "en" | "zh" | "ja" | "ko" | "es";

export const LOCALE_LABELS: Record<Locale, { label: string; native: string }> = {
  en: { label: "EN", native: "English" },
  zh: { label: "中文", native: "简体中文" },
  ja: { label: "日本語", native: "日本語" },
  ko: { label: "한국어", native: "한국어" },
  es: { label: "ES", native: "Español" },
};

export const LOCALES: Locale[] = ["en", "zh", "ja", "ko", "es"];

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
  dict: <T = unknown>(key: string) => T | undefined;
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

function flatten(obj: Record<string, unknown>, prefix = ""): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") {
      result[path] = value;
    } else if (value && typeof value === "object") {
      Object.assign(result, flatten(value as Record<string, unknown>, path));
    }
  }
  return result;
}

const dictionaries: Record<Locale, Record<string, unknown>> = {
  en: en as unknown as Record<string, unknown>,
  zh: zh as unknown as Record<string, unknown>,
  ja: ja as unknown as Record<string, unknown>,
  ko: ko as unknown as Record<string, unknown>,
  es: es as unknown as Record<string, unknown>,
};

const flatDictionaries: Record<Locale, Record<string, string>> = {
  en: flatten(en as unknown as Record<string, unknown>),
  zh: flatten(zh as unknown as Record<string, unknown>),
  ja: flatten(ja as unknown as Record<string, unknown>),
  ko: flatten(ko as unknown as Record<string, unknown>),
  es: flatten(es as unknown as Record<string, unknown>),
};

function isValidLocale(s: string): s is Locale {
  return LOCALES.includes(s as Locale);
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("filemagic-locale");
    if (saved && isValidLocale(saved)) {
      setLocaleState(saved);
    }
    setMounted(true);
  }, []);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem("filemagic-locale", newLocale);
    document.cookie = `filemagic-locale=${newLocale};path=/;max-age=31536000`;
  }, []);

  const t = useCallback(
    (key: string): string => {
      return flatDictionaries[locale]?.[key] ?? flatDictionaries.en[key] ?? key;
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

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  if (!mounted) {
    return (
      <I18nContext.Provider value={{ locale: "en", setLocale, t, dict }}>
        {children}
      </I18nContext.Provider>
    );
  }

  return (
    <I18nContext.Provider value={{ locale, setLocale, t, dict }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
