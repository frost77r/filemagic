"use client";

import { useState, useMemo, useRef } from "react";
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
  return str.replace(/(^\s*[\p{L}\p{N}]|[.!?]\s+[\p{L}\p{N}])/gu, (c) => c.toUpperCase());
}

function toToggleCase(str: string): string {
  return str
    .split("")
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
  const copyRequest = useRef(0);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  const invalidateCopy = () => {
    copyRequest.current += 1;
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = null;
    setCopied(null);
    setCopyError("");
  };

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
      copyTimer.current = setTimeout(() => {
        if (request === copyRequest.current) setCopied(null);
        copyTimer.current = null;
      }, 2000);
    } catch {
      if (request !== copyRequest.current) return;
      setCopyError("Clipboard unavailable. Select and copy the value manually.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-cyan-600 to-sky-400 bg-clip-text text-transparent">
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
            <label className="text-sm font-medium text-gray-500">{t("tools.textCaseConverter.inputLabel")}</label>
            {input && (
              <button onClick={() => { setInput(""); invalidateCopy(); }} className="text-sm text-red-500 hover:text-red-600 font-medium">
                {t("tools.textCaseConverter.clear")}
              </button>
            )}
          </div>
          <textarea
            value={input}
            onChange={(e) => { setInput(e.target.value); invalidateCopy(); }}
            placeholder={t("tools.textCaseConverter.placeholder")}
            className="w-full h-40 p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-base focus:ring-2 focus:ring-cyan-500 outline-none transition-all shadow-inner"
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
            {cases.map((c) => (
              <div
                key={c.key}
                className="flex items-start gap-3 p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl group hover:border-cyan-400 transition-colors"
              >
                <div className="flex-shrink-0 w-28">
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-600">{c.label}</span>
                </div>
                <p className="flex-1 text-sm font-mono break-all whitespace-pre-wrap">{c.value}</p>
                <button
                  aria-label={`${copied === c.key ? "Copied" : "Copy"} ${c.label}`}
                  title={`${copied === c.key ? "Copied" : "Copy"} ${c.label}`}
                  onClick={() => void copyValue(c.value, c.key)}
                  className="flex-shrink-0 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity text-cyan-600 hover:text-cyan-700"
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
                <div className="w-8 h-8 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">{i}</div>
                <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t(`tools.textCaseConverter.howTo.step${i}`) }} />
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
              <div className="flex items-center gap-2 mb-2 font-bold text-cyan-600">{f.icon} <span>{t(`tools.textCaseConverter.features.${f.titleKey}`)}</span></div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t(`tools.textCaseConverter.features.${f.descKey}`)}</p>
            </div>
          ))}
        </div>

        <h3>{t("tools.textCaseConverter.privacy.title")}</h3>
        <p>{t("tools.textCaseConverter.privacy.desc")}</p>

        <h3 className="flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-cyan-600" />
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

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
