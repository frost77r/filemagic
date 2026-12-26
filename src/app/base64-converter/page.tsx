"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
import { Code, Copy, Check, ShieldCheck, Zap, HelpCircle, ArrowRightLeft, Binary, Palette, Fingerprint, CaseSensitive } from "lucide-react";
import Link from "next/link";

const MAX_INPUT_LENGTH = 1_000_000;

function bytesToBase64(bytes: Uint8Array) {
  let binary = "";
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }
  return btoa(binary);
}

function base64ToText(value: string) {
  const binary = atob(value);
  if (btoa(binary) !== value) throw new Error("Non-canonical Base64");
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

export default function Base64Converter() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyRequest = useRef(0);

  useEffect(() => () => {
    copyRequest.current += 1;
    if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
  }, []);

  const clearCopyFeedback = () => {
    copyRequest.current += 1;
    if (copyTimeoutRef.current) {
      clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = null;
    }
    setCopied(false);
    setCopyError(false);
  };

  const handleConvert = () => {
    setError(null);
    clearCopyFeedback();
    if (input.length > MAX_INPUT_LENGTH) {
      setOutput("");
      setError(`Input is limited to ${MAX_INPUT_LENGTH.toLocaleString()} characters.`);
      return;
    }
    try {
      if (mode === "encode") {
        setOutput(bytesToBase64(new TextEncoder().encode(input)));
      } else {
        const normalized = input.replace(/[\t\n\f\r ]/g, "");
        if (!normalized || normalized.length % 4 !== 0 || !/^[A-Za-z0-9+/]*={0,2}$/.test(normalized) || /=/.test(normalized.slice(0, -2))) {
          throw new Error("Invalid Base64");
        }
        setOutput(base64ToText(normalized));
      }
    } catch {
      setOutput("");
      setError(t("tools.base64Converter.invalidInput"));
    }
  };

  const handleCopy = async () => {
    clearCopyFeedback();
    const request = ++copyRequest.current;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(output);
      if (request !== copyRequest.current) return;
      setCopied(true);
      setCopyError(false);
      copyTimeoutRef.current = setTimeout(() => {
        if (request === copyRequest.current) setCopied(false);
        copyTimeoutRef.current = null;
      }, 2000);
    } catch {
      if (request !== copyRequest.current) return;
      setCopied(false);
      setCopyError(true);
    }
  };

  const invalidateCopy = () => {
    clearCopyFeedback();
  };

  const handleInputChange = (value: string) => {
    setInput(value);
    setOutput("");
    setError(null);
    invalidateCopy();
  };

  const handleModeChange = (nextMode: "encode" | "decode") => {
    setMode(nextMode);
    setOutput("");
    setError(null);
    invalidateCopy();
  };

  const handleSwap = () => {
    if (!output) return;
    setInput(output);
    setOutput("");
    setMode(mode === "encode" ? "decode" : "encode");
    setError(null);
    invalidateCopy();
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-emerald-700 dark:text-emerald-300">
          {t("tools.base64Converter.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.base64Converter.subtitle")}
        </p>
        <PrivacyBadge localProcessing={true} />
      </div>

      <div className="max-w-3xl mx-auto mb-16 space-y-6">
        {/* Mode Toggle */}
        <fieldset className="flex flex-wrap items-center justify-center gap-2">
          <legend className="sr-only">Encode or decode</legend>
          <button
            type="button"
            aria-pressed={mode === "encode"}
            onClick={() => handleModeChange("encode")}
            className={`min-h-11 px-5 py-2 rounded-full text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:focus-visible:ring-emerald-300 ${mode === "encode" ? "bg-emerald-700 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"}`}
          >
            {t("tools.base64Converter.encode")}
          </button>
          <button
            type="button"
            aria-pressed={mode === "decode"}
            onClick={() => handleModeChange("decode")}
            className={`min-h-11 px-5 py-2 rounded-full text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:focus-visible:ring-emerald-300 ${mode === "decode" ? "bg-emerald-700 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"}`}
          >
            {t("tools.base64Converter.decode")}
          </button>
        </fieldset>

        {/* Input */}
        <div>
          <label htmlFor="base64-input" className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2 block">
            {mode === "encode" ? t("tools.base64Converter.plainText") : "Base64"}
          </label>
          <textarea
            id="base64-input"
            maxLength={MAX_INPUT_LENGTH + 1}
            aria-invalid={!!error}
            aria-describedby={error ? "base64-input-error base64-input-limit" : "base64-input-limit"}
            value={input}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder={mode === "encode" ? t("tools.base64Converter.encodePlaceholder") : t("tools.base64Converter.decodePlaceholder")}
            className="min-h-11 min-w-0 w-full h-40 p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:focus-visible:ring-emerald-300 transition-all shadow-inner"
          />
          <p id="base64-input-limit" className="mt-1 text-xs text-gray-500 dark:text-gray-400">Input is limited to {MAX_INPUT_LENGTH.toLocaleString()} characters.</p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleConvert}
            disabled={!input}
            className="min-h-11 px-8 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-full transition-colors flex items-center gap-2 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:focus-visible:ring-emerald-300"
          >
            <ArrowRightLeft className="w-5 h-5" />
            {t("tools.base64Converter.convert")}
          </button>
          <button
            type="button"
            onClick={handleSwap}
            disabled={!output}
            className="min-h-11 min-w-11 p-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:focus-visible:ring-emerald-300 disabled:cursor-not-allowed disabled:opacity-50"
            title="Swap"
            aria-label="Swap input and output"
          >
            <ArrowRightLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        {error && (
          <div id="base64-input-error" role="alert" className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-2xl text-sm">
            {error}
          </div>
        )}
        {copyError && (
          <div role="alert" className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-2xl text-sm">
            Clipboard unavailable. Select and copy manually.
          </div>
        )}

        {/* Output */}
        {output && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label htmlFor="base64-output" className="min-w-0 text-sm font-medium text-gray-600 dark:text-gray-400">
                {mode === "encode" ? "Base64" : t("tools.base64Converter.plainText")}
              </label>
              <button type="button" onClick={handleCopy} className="min-h-11 flex items-center gap-1 text-sm text-emerald-700 dark:text-emerald-300 hover:text-emerald-800 dark:hover:text-emerald-200 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:focus-visible:ring-emerald-300 rounded-sm">
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? t("tools.base64Converter.copied") : t("tools.base64Converter.copy")}
              </button>
              <span className="sr-only" role="status" aria-live="polite">{copied ? t("tools.base64Converter.copied") : ""}</span>
            </div>
            <textarea
              id="base64-output"
              readOnly
              value={output}
              className="min-h-11 min-w-0 w-full h-40 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:focus-visible:ring-emerald-300"
            />
          </div>
        )}
      </div>

      {/* SEO Content */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2>{t("tools.base64Converter.whyTitle")}</h2>
        <p>{t("tools.base64Converter.intro.p1")}</p>
        <p>{t("tools.base64Converter.intro.p2")}</p>

        <h3>{t("tools.base64Converter.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex min-w-0 gap-4">
                <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">{i}</div>
                <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t(`tools.base64Converter.howTo.step${i}`) }} />
              </div>
            ))}
          </div>
        </div>

        <h3>{t("tools.base64Converter.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          {[
            { icon: <ArrowRightLeft className="w-5 h-5" />, titleKey: "item1Title", descKey: "item1Desc" },
            { icon: <Binary className="w-5 h-5" />, titleKey: "item2Title", descKey: "item2Desc" },
            { icon: <Zap className="w-5 h-5" />, titleKey: "item3Title", descKey: "item3Desc" },
            { icon: <ShieldCheck className="w-5 h-5" />, titleKey: "item4Title", descKey: "item4Desc" },
          ].map((f, i) => (
            <div key={i} className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2 mb-2 font-bold text-emerald-600 dark:text-emerald-300">{f.icon} <span>{t(`tools.base64Converter.features.${f.titleKey}`)}</span></div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t(`tools.base64Converter.features.${f.descKey}`)}</p>
            </div>
          ))}
        </div>

        <h3>{t("tools.base64Converter.privacy.title")}</h3>
        <p>{t("tools.base64Converter.privacy.desc")}</p>

        <h3 className="flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-emerald-600 dark:text-emerald-300" />
          {t("tools.base64Converter.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
              <h4 className="font-bold text-lg mb-2">{t(`tools.base64Converter.faq.q${i}`)}</h4>
              <p className="text-gray-600 dark:text-gray-400">{t(`tools.base64Converter.faq.a${i}`)}</p>
            </div>
          ))}
        </div>

        <RelatedTools currentPath="/base64-converter" />

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-600 dark:text-gray-400 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
