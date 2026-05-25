"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import { Code, Copy, Check, ShieldCheck, Zap, HelpCircle, ArrowRightLeft, Binary, Palette, Fingerprint, CaseSensitive } from "lucide-react";
import Link from "next/link";

export default function Base64Converter() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleConvert = () => {
    setError(null);
    try {
      if (mode === "encode") {
        setOutput(btoa(unescape(encodeURIComponent(input))));
      } else {
        setOutput(decodeURIComponent(escape(atob(input))));
      }
    } catch {
      setError(t("tools.base64Converter.invalidInput"));
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSwap = () => {
    setInput(output);
    setOutput("");
    setMode(mode === "encode" ? "decode" : "encode");
    setError(null);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-emerald-600 to-teal-400 bg-clip-text text-transparent">
          {t("tools.base64Converter.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.base64Converter.subtitle")}
        </p>
      </div>

      <div className="max-w-3xl mx-auto mb-16 space-y-6">
        {/* Mode Toggle */}
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => { setMode("encode"); setOutput(""); setError(null); }}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${mode === "encode" ? "bg-emerald-600 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"}`}
          >
            {t("tools.base64Converter.encode")}
          </button>
          <button
            onClick={() => { setMode("decode"); setOutput(""); setError(null); }}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${mode === "decode" ? "bg-emerald-600 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"}`}
          >
            {t("tools.base64Converter.decode")}
          </button>
        </div>

        {/* Input */}
        <div>
          <label className="text-sm font-medium text-gray-500 mb-2 block">
            {mode === "encode" ? t("tools.base64Converter.plainText") : "Base64"}
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === "encode" ? t("tools.base64Converter.encodePlaceholder") : t("tools.base64Converter.decodePlaceholder")}
            className="w-full h-40 p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 font-mono text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all shadow-inner"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={handleConvert}
            disabled={!input}
            className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full transition-colors flex items-center gap-2 disabled:opacity-50"
          >
            <ArrowRightLeft className="w-5 h-5" />
            {t("tools.base64Converter.convert")}
          </button>
          <button
            onClick={handleSwap}
            className="p-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors"
            title="Swap"
          >
            <ArrowRightLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-2xl text-sm">
            {error}
          </div>
        )}

        {/* Output */}
        {output && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-500">
                {mode === "encode" ? "Base64" : t("tools.base64Converter.plainText")}
              </label>
              <button onClick={handleCopy} className="flex items-center gap-1 text-sm text-emerald-600 hover:text-emerald-700 font-medium">
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? t("tools.base64Converter.copied") : t("tools.base64Converter.copy")}
              </button>
            </div>
            <textarea
              readOnly
              value={output}
              className="w-full h-40 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 font-mono text-sm"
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
          <ol className="space-y-4">
            {[1, 2, 3].map((i) => (
              <li key={i} className="flex gap-4">
                <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">{i}</div>
                <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t(`tools.base64Converter.howTo.step${i}`) }} />
              </li>
            ))}
          </ol>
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
              <div className="flex items-center gap-2 mb-2 font-bold text-emerald-600">{f.icon} <span>{t(`tools.base64Converter.features.${f.titleKey}`)}</span></div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t(`tools.base64Converter.features.${f.descKey}`)}</p>
            </div>
          ))}
        </div>

        <h3>{t("tools.base64Converter.privacy.title")}</h3>
        <p>{t("tools.base64Converter.privacy.desc")}</p>

        <h3 className="flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-emerald-600" />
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

        <h3>{t("tools.base64Converter.exploreMore")}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
          <Link href="/url-encoder-decoder" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-emerald-400 transition-colors">
            <Code className="w-6 h-6 text-indigo-500" />
            <span className="font-medium">{t("footer.urlEncoderDecoder")}</span>
          </Link>
          <Link href="/json-formatter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-emerald-400 transition-colors">
            <Binary className="w-6 h-6 text-yellow-500" />
            <span className="font-medium">{t("footer.jsonFormatter")}</span>
          </Link>
          <Link href="/color-converter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-emerald-400 transition-colors">
            <Palette className="w-6 h-6 text-pink-500" />
            <span className="font-medium">{t("footer.colorConverter")}</span>
          </Link>
          <Link href="/uuid-generator" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-emerald-400 transition-colors">
            <Fingerprint className="w-6 h-6 text-violet-500" />
            <span className="font-medium">{t("footer.uuidGenerator")}</span>
          </Link>
          <Link href="/text-case-converter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-emerald-400 transition-colors">
            <CaseSensitive className="w-6 h-6 text-cyan-500" />
            <span className="font-medium">{t("footer.textCaseConverter")}</span>
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
