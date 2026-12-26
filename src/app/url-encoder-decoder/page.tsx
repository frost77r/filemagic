"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import { Globe, Copy, Check, ShieldCheck, Zap, HelpCircle, ArrowRightLeft, Link2, Code, Palette, Clock, Fingerprint, Binary } from "lucide-react";
import Link from "next/link";

export default function UrlEncoderDecoder() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const copyRequest = useRef(0);
  const copyTimer = useRef<number | null>(null);
  const MAX_INPUT = 200_000;

  useEffect(() => () => {
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
  }, []);

  const resetCopyState = () => {
    copyRequest.current++;
    if (copyTimer.current !== null) {
      window.clearTimeout(copyTimer.current);
      copyTimer.current = null;
    }
    setCopied(false);
  };

  const handleConvert = () => {
    resetCopyState();
    setError(null);
    setOutput("");
    if (input.length > MAX_INPUT) {
      setError(t("tools.urlEncoderDecoder.invalidInput"));
      return;
    }
    try {
      if (mode === "encode") {
        setOutput(encodeURIComponent(input));
      } else {
        setOutput(decodeURIComponent(input));
      }
    } catch {
      setOutput("");
      setError(t("tools.urlEncoderDecoder.invalidInput"));
    }
  };

  const handleCopy = async () => {
    const request = ++copyRequest.current;
    if (copyTimer.current !== null) {
      window.clearTimeout(copyTimer.current);
      copyTimer.current = null;
    }
    setCopied(false);
    setError(null);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(output);
      if (request !== copyRequest.current) return;
      setCopied(true);
      copyTimer.current = window.setTimeout(() => {
        if (request === copyRequest.current) setCopied(false);
        copyTimer.current = null;
      }, 2000);
    } catch {
      if (request === copyRequest.current) { setCopied(false); setError("Clipboard unavailable. Select and copy the output manually."); }
    }
  };

  const handleSwap = () => {
    resetCopyState();
    setInput(output);
    setOutput("");
    setMode(mode === "encode" ? "decode" : "encode");
    setError(null);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-indigo-700 dark:text-indigo-300">
          {t("tools.urlEncoderDecoder.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.urlEncoderDecoder.subtitle")}
        </p>
      </div>

      <div className="max-w-3xl mx-auto mb-16 space-y-6">
        {/* Mode Toggle */}
        <fieldset className="flex flex-wrap items-center justify-center gap-2">
          <legend className="sr-only">Encode or decode</legend>
          <button
            type="button"
            aria-pressed={mode === "encode"}
            onClick={() => { resetCopyState(); setMode("encode"); setOutput(""); setError(null); }}
            className={`min-h-11 px-5 py-2 rounded-full text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 dark:focus-visible:ring-indigo-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 ${mode === "encode" ? "bg-indigo-600 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"}`}
          >
            {t("tools.urlEncoderDecoder.encode")}
          </button>
          <button
            type="button"
            aria-pressed={mode === "decode"}
            onClick={() => { resetCopyState(); setMode("decode"); setOutput(""); setError(null); }}
            className={`min-h-11 px-5 py-2 rounded-full text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 dark:focus-visible:ring-indigo-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 ${mode === "decode" ? "bg-indigo-600 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"}`}
          >
            {t("tools.urlEncoderDecoder.decode")}
          </button>
        </fieldset>

        {/* Input */}
        <div>
          <label htmlFor="url-encoder-input" className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2 block">
            {mode === "encode" ? t("tools.urlEncoderDecoder.originalText") : t("tools.urlEncoderDecoder.encodedText")}
          </label>
          <textarea
            id="url-encoder-input"
            value={input}
            maxLength={MAX_INPUT}
            onChange={(e) => { resetCopyState(); setInput(e.target.value); setOutput(""); setError(null); }}
            aria-invalid={!!error}
            aria-describedby={error ? "url-encoder-input-error" : undefined}
            placeholder={mode === "encode" ? t("tools.urlEncoderDecoder.encodePlaceholder") : t("tools.urlEncoderDecoder.decodePlaceholder")}
            className="min-h-11 min-w-0 w-full h-40 p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 dark:focus-visible:ring-indigo-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 transition-all shadow-inner"
          />
          <p className="mt-1 text-xs text-gray-500">Maximum {MAX_INPUT.toLocaleString()} characters</p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleConvert}
            disabled={!input}
            className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-full transition-colors flex items-center gap-2 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 dark:focus-visible:ring-indigo-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2"
          >
            <ArrowRightLeft className="w-5 h-5" />
            {t("tools.urlEncoderDecoder.convert")}
          </button>
          <button
            type="button"
            onClick={handleSwap}
             disabled={!output}
            className="min-h-11 min-w-11 p-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 dark:focus-visible:ring-indigo-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2"
            title="Swap"
            aria-label="Swap input and output"
          >
            <ArrowRightLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        {error && (
          <div id="url-encoder-input-error" role="alert" className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-2xl text-sm">
            {error}
          </div>
        )}

        {/* Output */}
        {output && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label htmlFor="url-encoder-output" className="min-w-0 text-sm font-medium text-gray-500 dark:text-gray-400">
                {mode === "encode" ? t("tools.urlEncoderDecoder.encodedText") : t("tools.urlEncoderDecoder.originalText")}
              </label>
              <button type="button" onClick={handleCopy} className="min-h-11 flex items-center gap-1 text-sm text-indigo-600 dark:text-indigo-300 hover:text-indigo-700 dark:hover:text-indigo-200 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 dark:focus-visible:ring-indigo-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 rounded-sm">
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? t("tools.urlEncoderDecoder.copied") : t("tools.urlEncoderDecoder.copy")}
              </button>
              <span className="sr-only" role="status" aria-live="polite">{copied ? t("tools.urlEncoderDecoder.copied") : ""}</span>
            </div>
            <textarea
              id="url-encoder-output"
              readOnly
              value={output}
              className="min-h-11 min-w-0 w-full h-40 p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 dark:focus-visible:ring-indigo-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2"
            />
          </div>
        )}
      </div>

      {/* SEO Content */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2>{t("tools.urlEncoderDecoder.whyTitle")}</h2>
        <p>{t("tools.urlEncoderDecoder.intro.p1")}</p>
        <p>{t("tools.urlEncoderDecoder.intro.p2")}</p>

        <h3>{t("tools.urlEncoderDecoder.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex min-w-0 gap-4">
                <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">{i}</div>
                <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t(`tools.urlEncoderDecoder.howTo.step${i}`) }} />
              </div>
            ))}
          </div>
        </div>

        <h3>{t("tools.urlEncoderDecoder.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          {[
            { icon: <ArrowRightLeft className="w-5 h-5" />, titleKey: "item1Title", descKey: "item1Desc" },
            { icon: <Globe className="w-5 h-5" />, titleKey: "item2Title", descKey: "item2Desc" },
            { icon: <Zap className="w-5 h-5" />, titleKey: "item3Title", descKey: "item3Desc" },
            { icon: <ShieldCheck className="w-5 h-5" />, titleKey: "item4Title", descKey: "item4Desc" },
          ].map((f, i) => (
            <div key={i} className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2 mb-2 font-bold text-indigo-600 dark:text-indigo-300">{f.icon} <span>{t(`tools.urlEncoderDecoder.features.${f.titleKey}`)}</span></div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t(`tools.urlEncoderDecoder.features.${f.descKey}`)}</p>
            </div>
          ))}
        </div>

        <h3>{t("tools.urlEncoderDecoder.privacy.title")}</h3>
        <p>{t("tools.urlEncoderDecoder.privacy.desc")}</p>

        <h3 className="flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-indigo-600 dark:text-indigo-300" />
          {t("tools.urlEncoderDecoder.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
              <h4 className="font-bold text-lg mb-2">{t(`tools.urlEncoderDecoder.faq.q${i}`)}</h4>
              <p className="text-gray-600 dark:text-gray-400">{t(`tools.urlEncoderDecoder.faq.a${i}`)}</p>
            </div>
          ))}
        </div>

        <h3>{t("tools.urlEncoderDecoder.exploreMore")}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
          <Link href="/base64-converter" className="min-h-11 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-indigo-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 dark:focus-visible:ring-indigo-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <Code className="w-6 h-6 text-emerald-500" />
            <span className="min-w-0 break-words font-medium">{t("footer.base64Converter")}</span>
          </Link>
          <Link href="/json-formatter" className="min-h-11 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-indigo-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 dark:focus-visible:ring-indigo-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <Link2 className="w-6 h-6 text-yellow-500" />
            <span className="min-w-0 break-words font-medium">{t("footer.jsonFormatter")}</span>
          </Link>
          <Link href="/color-converter" className="min-h-11 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-indigo-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 dark:focus-visible:ring-indigo-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <Palette className="w-6 h-6 text-pink-500" />
            <span className="min-w-0 break-words font-medium">{t("footer.colorConverter")}</span>
          </Link>
          <Link href="/timestamp-converter" className="min-h-11 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-indigo-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 dark:focus-visible:ring-indigo-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <Clock className="w-6 h-6 text-amber-500" />
            <span className="min-w-0 break-words font-medium">{t("footer.timestampConverter")}</span>
          </Link>
          <Link href="/uuid-generator" className="min-h-11 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-indigo-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 dark:focus-visible:ring-indigo-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <Fingerprint className="w-6 h-6 text-violet-500" />
            <span className="min-w-0 break-words font-medium">{t("footer.uuidGenerator")}</span>
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
