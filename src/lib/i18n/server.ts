import { cookies } from "next/headers";
import type { Metadata } from "next";
import en from "./en";
import zh from "./zh";
import ja from "./ja";
import ko from "./ko";
import es from "./es";
import type { Locale } from "./context";

const dictionaries: Record<string, Record<string, unknown>> = {
  en: en as unknown as Record<string, unknown>,
  zh: zh as unknown as Record<string, unknown>,
  ja: ja as unknown as Record<string, unknown>,
  ko: ko as unknown as Record<string, unknown>,
  es: es as unknown as Record<string, unknown>,
};

const LOCALES = ["en", "zh", "ja", "ko", "es"];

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

export async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const saved = cookieStore.get("filemagic-locale")?.value;
  if (saved && LOCALES.includes(saved)) return saved as Locale;
  return "en";
}

export function getMetadata(
  locale: Locale,
  titleKey: string,
  descKey: string
): { title: string; description: string } {
  const dict = dictionaries[locale] || dictionaries.en;
  const title =
    (getNestedValue(dict, titleKey) as string) ||
    (getNestedValue(dictionaries.en, titleKey) as string) ||
    titleKey;
  const description =
    (getNestedValue(dict, descKey) as string) ||
    (getNestedValue(dictionaries.en, descKey) as string) ||
    descKey;
  return { title, description };
}

/** Sync version that reads directly from English — no cookies/async needed. Use in layout.tsx for static metadata. */
export function getStaticMetadata(
  titleKey: string,
  descKey: string,
  path: string
): Metadata {
  const dict = en as Record<string, unknown>;
  const rawTitle = (getNestedValue(dict, titleKey) as string) || titleKey;
  const description = (getNestedValue(dict, descKey) as string) || descKey;
  const title = `${rawTitle} - FileMagic`;
  const url = `https://filemagic.eu.cc${path}`;
  
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "FileMagic",
      images: [
        {
          url: "https://filemagic.eu.cc/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: "FileMagic - Free Browser-Based File Tools",
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function getStaticFaqs(toolKey: string): { q: string; a: string }[] {
  const dict = en as Record<string, unknown>;
  const faqObj = getNestedValue(dict, `${toolKey}.faq`) as Record<string, string>;
  const faqs: { q: string; a: string }[] = [];
  
  if (faqObj) {
    if (Array.isArray(faqObj)) {
      return faqObj as { q: string; a: string }[];
    }
    
    let i = 1;
    while (faqObj[`q${i}`] && faqObj[`a${i}`]) {
      faqs.push({
        q: faqObj[`q${i}`],
        a: faqObj[`a${i}`],
      });
      i++;
    }
  }
  
  return faqs;
}
