"use client";

import { useState, useCallback } from "react";
import { useI18n } from "@/lib/i18n/context";
import { Fingerprint, Copy, Check, ShieldCheck, Zap, HelpCircle, RefreshCw, Hash, Globe, Binary, Palette } from "lucide-react";
import Link from "next/link";

function generateUUID(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export default function UuidGenerator() {
  const { t } = useI18n();
  const [uuids, setUuids] = useState<string[]>([generateUUID()]);
  const [count, setCount] = useState(1);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const [uppercase, setUppercase] = useState(false);
  const [noDashes, setNoDashes] = useState(false);

  const format = (uuid: string) => {
    let result = uppercase ? uuid.toUpperCase() : uuid;
    if (noDashes) result = result.replace(/-/g, "");
    return result;
  };

  const generate = useCallback(() => {
    const newUuids = Array.from({ length: Math.max(1, Math.min(100, count)) }, () => generateUUID());
    setUuids(newUuids);
    setCopiedIdx(null);
    setCopiedAll(false);
  }, [count]);

  const copyOne = (uuid: string, idx: number) => {
    navigator.clipboard.writeText(format(uuid));
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const copyAll = () => {
    navigator.clipboard.writeText(uuids.map(format).join("\n"));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-violet-600 to-purple-400 bg-clip-text text-transparent">
          {t("tools.uuidGenerator.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.uuidGenerator.subtitle")}
        </p>
      </div>

      <div className="max-w-3xl mx-auto mb-16 space-y-6">
        {/* Controls */}
        <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 space-y-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-500">{t("tools.uuidGenerator.count")}</label>
              <input
                type="number"
                min={1}
                max={100}
                value={count}
                onChange={(e) => setCount(parseInt(e.target.value) || 1)}
                className="w-20 px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-mono text-center focus:ring-2 focus:ring-violet-500 outline-none"
              />
            </div>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} className="rounded" />
              {t("tools.uuidGenerator.uppercase")}
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={noDashes} onChange={(e) => setNoDashes(e.target.checked)} className="rounded" />
              {t("tools.uuidGenerator.noDashes")}
            </label>
            <button
              onClick={generate}
              className="ml-auto px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-full transition-colors flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              {t("tools.uuidGenerator.generate")}
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-2">
          {uuids.length > 1 && (
            <div className="flex justify-end">
              <button onClick={copyAll} className="flex items-center gap-1 text-sm text-violet-600 hover:text-violet-700 font-medium">
                {copiedAll ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedAll ? t("tools.uuidGenerator.copied") : t("tools.uuidGenerator.copyAll")}
              </button>
            </div>
          )}
          {uuids.map((uuid, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl group hover:border-violet-400 transition-colors"
            >
              <span className="text-xs text-gray-400 w-6 text-right font-mono">{i + 1}</span>
              <code className="flex-1 font-mono text-sm break-all">{format(uuid)}</code>
              <button
                onClick={() => copyOne(uuid, i)}
                className="opacity-0 group-hover:opacity-100 transition-opacity text-violet-600 hover:text-violet-700"
              >
                {copiedIdx === i ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* SEO Content */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2>{t("tools.uuidGenerator.whyTitle")}</h2>
        <p>{t("tools.uuidGenerator.intro.p1")}</p>
        <p>{t("tools.uuidGenerator.intro.p2")}</p>

        <h3>{t("tools.uuidGenerator.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            {[1, 2, 3].map((i) => (
              <li key={i} className="flex gap-4">
                <div className="w-8 h-8 bg-violet-100 dark:bg-violet-900/30 text-violet-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">{i}</div>
                <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t(`tools.uuidGenerator.howTo.step${i}`) }} />
              </li>
            ))}
          </ol>
        </div>

        <h3>{t("tools.uuidGenerator.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          {[
            { icon: <Fingerprint className="w-5 h-5" />, titleKey: "item1Title", descKey: "item1Desc" },
            { icon: <Hash className="w-5 h-5" />, titleKey: "item2Title", descKey: "item2Desc" },
            { icon: <Zap className="w-5 h-5" />, titleKey: "item3Title", descKey: "item3Desc" },
            { icon: <ShieldCheck className="w-5 h-5" />, titleKey: "item4Title", descKey: "item4Desc" },
          ].map((f, i) => (
            <div key={i} className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2 mb-2 font-bold text-violet-600">{f.icon} <span>{t(`tools.uuidGenerator.features.${f.titleKey}`)}</span></div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t(`tools.uuidGenerator.features.${f.descKey}`)}</p>
            </div>
          ))}
        </div>

        <h3>{t("tools.uuidGenerator.privacy.title")}</h3>
        <p>{t("tools.uuidGenerator.privacy.desc")}</p>

        <h3 className="flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-violet-600" />
          {t("tools.uuidGenerator.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
              <h4 className="font-bold text-lg mb-2">{t(`tools.uuidGenerator.faq.q${i}`)}</h4>
              <p className="text-gray-600 dark:text-gray-400">{t(`tools.uuidGenerator.faq.a${i}`)}</p>
            </div>
          ))}
        </div>

        <h3>{t("tools.uuidGenerator.exploreMore")}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
          <Link href="/timestamp-converter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-violet-400 transition-colors">
            <Zap className="w-6 h-6 text-amber-500" />
            <span className="font-medium">{t("footer.timestampConverter")}</span>
          </Link>
          <Link href="/json-formatter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-violet-400 transition-colors">
            <Hash className="w-6 h-6 text-yellow-500" />
            <span className="font-medium">{t("footer.jsonFormatter")}</span>
          </Link>
          <Link href="/url-encoder-decoder" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-violet-400 transition-colors">
            <Globe className="w-6 h-6 text-indigo-500" />
            <span className="font-medium">{t("footer.urlEncoderDecoder")}</span>
          </Link>
          <Link href="/base64-converter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-violet-400 transition-colors">
            <Binary className="w-6 h-6 text-emerald-500" />
            <span className="font-medium">{t("footer.base64Converter")}</span>
          </Link>
          <Link href="/color-converter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-violet-400 transition-colors">
            <Palette className="w-6 h-6 text-pink-500" />
            <span className="font-medium">{t("footer.colorConverter")}</span>
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
