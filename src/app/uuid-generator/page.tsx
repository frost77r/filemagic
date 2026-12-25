"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
import { Fingerprint, Copy, Check, ShieldCheck, Zap, HelpCircle, RefreshCw, Hash, Globe, Binary, Palette } from "lucide-react";
import Link from "next/link";

function generateUUID(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  if (typeof crypto === "undefined" || !crypto.getRandomValues) {
    throw new Error("Secure randomness is unavailable");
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
  const [uuids, setUuids] = useState<string[]>([]);
  const [generationError, setGenerationError] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [count, setCount] = useState(1);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const [uppercase, setUppercase] = useState(false);
  const [noDashes, setNoDashes] = useState(false);
  const copyRequestRef = useRef(0);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (copyTimeoutRef.current !== null) clearTimeout(copyTimeoutRef.current);
  }, []);

  const invalidateCopyFeedback = () => {
    copyRequestRef.current += 1;
    if (copyTimeoutRef.current !== null) {
      clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = null;
    }
    setCopiedIdx(null);
    setCopiedAll(false);
    setCopyError(false);
  };

  const format = (uuid: string) => {
    let result = uppercase ? uuid.toUpperCase() : uuid;
    if (noDashes) result = result.replace(/-/g, "");
    return result;
  };

  const generate = useCallback(() => {
    invalidateCopyFeedback();
    try {
      const newUuids = Array.from({ length: Math.max(1, Math.min(100, count)) }, () => generateUUID());
      setUuids(newUuids);
      setGenerationError(false);
    } catch {
      setUuids([]);
      setGenerationError(true);
    }
  }, [count]);

  const updateFormat = (update: () => void) => {
    update();
    invalidateCopyFeedback();
  };

  const copyOne = async (uuid: string, idx: number) => {
    const request = ++copyRequestRef.current;
    if (copyTimeoutRef.current !== null) {
      clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = null;
    }
    setCopiedIdx(null);
    setCopiedAll(false);
    setCopyError(false);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(format(uuid));
      if (copyRequestRef.current !== request) return;
      setCopiedIdx(idx);
      setCopiedAll(false);
      if (copyTimeoutRef.current !== null) clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = setTimeout(() => {
        if (copyRequestRef.current === request) {
          setCopiedIdx((current) => current === idx ? null : current);
          copyTimeoutRef.current = null;
        }
      }, 2000);
    } catch {
      if (copyRequestRef.current !== request) return;
      setCopiedIdx(null);
      setCopiedAll(false);
      setCopyError(true);
    }
  };

  const copyAll = async () => {
    const request = ++copyRequestRef.current;
    if (copyTimeoutRef.current !== null) {
      clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = null;
    }
    setCopiedIdx(null);
    setCopiedAll(false);
    setCopyError(false);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(uuids.map(format).join("\n"));
      if (copyRequestRef.current !== request) return;
      setCopiedIdx(null);
      setCopiedAll(true);
      if (copyTimeoutRef.current !== null) clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = setTimeout(() => {
        if (copyRequestRef.current === request) {
          setCopiedAll(false);
          copyTimeoutRef.current = null;
        }
      }, 2000);
    } catch {
      if (copyRequestRef.current !== request) return;
      setCopiedAll(false);
      setCopiedIdx(null);
      setCopyError(true);
    }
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
        <PrivacyBadge localProcessing={true} />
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
                onChange={(e) => {
                  const parsed = Number(e.target.value);
                  setCount(e.target.value === "" || !Number.isFinite(parsed) ? 1 : Math.max(1, Math.min(100, Math.trunc(parsed))));
                }}
                className="w-20 px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-mono text-center focus:ring-2 focus:ring-violet-500 outline-none"
              />
            </div>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={uppercase} onChange={(e) => updateFormat(() => setUppercase(e.target.checked))} className="rounded" />
              {t("tools.uuidGenerator.uppercase")}
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={noDashes} onChange={(e) => updateFormat(() => setNoDashes(e.target.checked))} className="rounded" />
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
          {generationError && <p role="alert" className="text-sm text-red-600 dark:text-red-400">Secure randomness is unavailable. Use a secure context or a supported browser to generate UUIDs.</p>}
          {copyError && <p role="alert" className="text-sm text-red-600 dark:text-red-400">Could not copy to clipboard. Select and copy the UUID manually.</p>}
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
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-4">
                <div className="w-8 h-8 bg-violet-100 dark:bg-violet-900/30 text-violet-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">{i}</div>
                <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t(`tools.uuidGenerator.howTo.step${i}`) }} />
              </div>
            ))}
          </div>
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

        <RelatedTools currentPath="/uuid-generator" />

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
