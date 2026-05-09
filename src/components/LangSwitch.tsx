"use client";

import { useI18n } from "@/lib/i18n/context";

export default function LangSwitch() {
  const { locale, setLocale, isZh } = useI18n();

  return (
    <button
      type="button"
      onClick={() => setLocale(isZh ? "en" : "zh")}
      className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider border border-gray-200 dark:border-gray-700 rounded-full hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-all bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 flex-shrink-0"
      aria-label="Switch language"
    >
      {isZh ? "EN" : "中文"}
    </button>
  );
}
