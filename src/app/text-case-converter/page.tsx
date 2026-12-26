"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { useI18n } from "@/lib/i18n/context";
import { CaseSensitive, Copy, Check, ShieldCheck, Zap, HelpCircle, Type, FileText, Globe, Palette, FileJson } from "lucide-react";
import Link from "next/link";

function toTitleCase(str: string): string {
  return str.replace(/[\p{L}\p{M}\p{N}]+(?:['’][\p{L}\p{M}\p{N}]+)*/gu, (word) => {
    const first = Array.from(word)[0];
    return first.toUpperCase() + word.slice(first.length).toLowerCase();
  });
}

function toSentenceCase(str: string): string {
  return str.toLowerCase().replace(/(^\s*[\p{L}\p{N}]|[.!?]\s+[\p{L}\p{N}])/gu, (c) => c.toUpperCase());
}

function toToggleCase(str: string): string {
  return Array.from(str)
    .map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()))
    .join("");
}

function toSlugCase(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s-]/gu, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function toDotCase(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s_]/gu, "")
    .replace(/[\s_]+/g, ".");
}

export default function TextCaseConverter() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const [copyError, setCopyError] = useState("");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyRequest = useRef(0);
  const invalidateCopy = () => {
    copyRequest.current += 1;
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = null;
    setCopied(null);
    setCopyError("");
  };

  useEffect(() => () => {
    if (copyTimer.current) clearTimeout(copyTimer.current);
  }, []);

  const cases = useMemo(() => {
    if (!input) return [];
    return [
      { key: "upper", label: t("tools.textCaseConverter.uppercase"), value: input.toUpperCase() },
      { key: "lower", label: t("tools.textCaseConverter.lowercase"), value: input.toLowerCase() },
      { key: "title", label: t("tools.textCaseConverter.titleCase"), value: toTitleCase(input) },
      { key: "sentence", label: t("tools.textCaseConverter.sentenceCase"), value: toSentenceCase(input) },
      { key: "toggle", label: t("tools.textCaseConverter.toggleCase"), value: toToggleCase(input) },
      { key: "slug", label: t("tools.textCaseConverter.slugCase"), value: toSlugCase(input) },
      { key: "dot", label: t("tools.textCaseConverter.dotCase"), value: toDotCase(input) },
    ];
  }, [input, t]);

  const copyValue = async (text: string, key: string) => {
    const request = ++copyRequest.current;
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = null;
    setCopied(null);
    setCopyError("");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(text);
      if (request !== copyRequest.current) return;
      setCopied(key);
      setCopyError("");
      copyTimer.current = setTimeout(() => {
        if (request === copyRequest.current) setCopied(null);
        copyTimer.current = null;
      }, 2000);
    } catch {
      if (request !== copyRequest.current) return;
      setCopied(null);
      setCopyError("Clipboard unavailable. Select and copy the value manually.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-cyan-700 dark:text-cyan-300">
          {t("tools.textCaseConverter.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.textCaseConverter.subtitle")}
        </p>
      </div>

      <div className="max-w-3xl mx-auto mb-16 space-y-6">
        {/* Input */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="text-case-input" className="text-sm font-medium text-gray-500 dark:text-gray-400">{t("tools.textCaseConverter.inputLabel")}</label>
            {input && (
              <button type="button" onClick={() => { setInput(""); invalidateCopy(); }} className="min-h-11 rounded px-2 text-sm text-red-700 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900">
                {t("tools.textCaseConverter.clear")}
              </button>
            )}
          </div>
          <textarea
            id="text-case-input"
            value={input}
            onChange={(e) => { setInput(e.target.value); invalidateCopy(); }}
            placeholder={t("tools.textCaseConverter.placeholder")}
            className="min-h-40 w-full rounded-2xl border border-gray-200 bg-white p-4 text-base shadow-inner transition-all focus-visible:border-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 dark:border-gray-800 dark:bg-gray-900"
          />
        </div>

        {/* Results */}
        {cases.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <Type className="w-5 h-5 text-cyan-500" />
              {t("tools.textCaseConverter.results")}
            </h2>
            <p role="status" aria-live="polite" className="text-sm text-amber-700 dark:text-amber-300">{copyError}</p>
            <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">{copied ? `${cases.find((item) => item.key === copied)?.label} copied to clipboard.` : ""}</p>
            {cases.map((c) => (
              <div
                key={c.key}
                className="flex min-w-0 flex-col items-start gap-2 p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl group hover:border-cyan-400 transition-colors sm:flex-row sm:items-start sm:gap-3"
              >
                <div className="w-auto flex-shrink-0 sm:w-28">
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-300">{c.label}</span>
                </div>
                <p className="min-w-0 flex-1 text-sm font-mono break-all whitespace-pre-wrap">{c.value}</p>
                <button
                  type="button"
                  aria-label={`Copy ${c.label}`}
                  onClick={() => void copyValue(c.value, c.key)}
                  className="flex min-h-11 min-w-11 flex-shrink-0 items-center justify-center rounded p-1 text-cyan-600 dark:text-cyan-300 transition-colors hover:text-cyan-700 dark:hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900"
                >
                  {copied === c.key ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SEO Content */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2>{t("tools.textCaseConverter.whyTitle")}</h2>
        <p>{t("tools.textCaseConverter.intro.p1")}</p>
        <p>{t("tools.textCaseConverter.intro.p2")}</p>

        <h3>{t("tools.textCaseConverter.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-4">
                <div className="w-8 h-8 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-800 dark:text-cyan-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">{i}</div>
                <p className="min-w-0 flex-1 text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t(`tools.textCaseConverter.howTo.step${i}`) }} />
              </div>
            ))}
          </div>
        </div>

        <h3>{t("tools.textCaseConverter.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          {[
            { icon: <CaseSensitive className="w-5 h-5" />, titleKey: "item1Title", descKey: "item1Desc" },
            { icon: <Type className="w-5 h-5" />, titleKey: "item2Title", descKey: "item2Desc" },
            { icon: <Zap className="w-5 h-5" />, titleKey: "item3Title", descKey: "item3Desc" },
            { icon: <ShieldCheck className="w-5 h-5" />, titleKey: "item4Title", descKey: "item4Desc" },
          ].map((f, i) => (
            <div key={i} className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2 mb-2 font-bold text-cyan-600 dark:text-cyan-300">{f.icon} <span>{t(`tools.textCaseConverter.features.${f.titleKey}`)}</span></div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t(`tools.textCaseConverter.features.${f.descKey}`)}</p>
            </div>
          ))}
        </div>

        <h3>{t("tools.textCaseConverter.privacy.title")}</h3>
        <p>{t("tools.textCaseConverter.privacy.desc")}</p>

        <h3 className="flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-cyan-600 dark:text-cyan-300" />
          {t("tools.textCaseConverter.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
              <h4 className="font-bold text-lg mb-2">{t(`tools.textCaseConverter.faq.q${i}`)}</h4>
              <p className="text-gray-600 dark:text-gray-400">{t(`tools.textCaseConverter.faq.a${i}`)}</p>
            </div>
          ))}
        </div>

        <h3>{t("tools.textCaseConverter.exploreMore")}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
          <Link href="/word-counter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-cyan-400 transition-colors">
            <Type className="w-6 h-6 text-blue-500" />
            <span className="font-medium">{t("footer.wordCounter")}</span>
          </Link>
          <Link href="/base64-converter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-cyan-400 transition-colors">
            <FileText className="w-6 h-6 text-emerald-500" />
            <span className="font-medium">{t("footer.base64Converter")}</span>
          </Link>
          <Link href="/url-encoder-decoder" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-cyan-400 transition-colors">
            <Globe className="w-6 h-6 text-indigo-500" />
            <span className="font-medium">{t("footer.urlEncoderDecoder")}</span>
          </Link>
          <Link href="/color-converter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-cyan-400 transition-colors">
            <Palette className="w-6 h-6 text-pink-500" />
            <span className="font-medium">{t("footer.colorConverter")}</span>
          </Link>
          <Link href="/json-formatter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-cyan-400 transition-colors">
            <FileJson className="w-6 h-6 text-yellow-500" />
            <span className="font-medium">{t("footer.jsonFormatter")}</span>
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
