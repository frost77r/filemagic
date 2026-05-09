"use client";

import { useState, useRef, useEffect } from "react";
import { useI18n, LOCALE_LABELS, LOCALES } from "@/lib/i18n/context";

export default function LangSwitch() {
  const { locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const current = LOCALE_LABELS[locale];

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="px-3 py-1.5 text-xs font-bold tracking-wider border border-gray-200 dark:border-gray-700 rounded-full hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-all bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 flex-shrink-0 flex items-center gap-1"
        aria-label="Switch language"
      >
        {current.label}
        <svg className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="absolute right-0 mt-1 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg py-1 min-w-[140px] z-50">
          {LOCALES.map((l) => {
            const info = LOCALE_LABELS[l];
            return (
              <button
                key={l}
                type="button"
                onClick={() => { setLocale(l); setOpen(false); }}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${
                  l === locale ? "text-primary-600 font-semibold" : "text-gray-600 dark:text-gray-300"
                }`}
              >
                {info.label} — {info.native}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
