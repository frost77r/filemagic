"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
import { Fingerprint, Copy, Check, ShieldCheck, Zap, HelpCircle, RefreshCw, Hash, Globe, Binary, Palette } from "lucide-react";
import Link from "next/link";

function generateUUID(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  if (typeof crypto === "undefined" || typeof crypto.getRandomValues !== "function") {
    throw new Error("Secure random generation is unavailable in this browser.");
  }
  crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export default function UuidGenerator() {
  const { t } = useI18n();
  const [uuids, setUuids] = useState<string[]>([]);
  const [generationError, setGenerationError] = useState("");
  const [count, setCount] = useState("1");
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [generationAnnouncement, setGenerationAnnouncement] = useState("");  const [uppercase, setUppercase] = useState(false);
  const [noDashes, setNoDashes] = useState(false);
  const copyTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyRequestRef = useRef(0);

  useEffect(() => () => {
    if (copyTimeout.current) clearTimeout(copyTimeout.current);
  }, []);

  const clearCopyTimeout = () => {
    if (copyTimeout.current) {
      clearTimeout(copyTimeout.current);
      copyTimeout.current = null;
    }
  };

  const scheduleCopyClear = (clear: () => void) => {
    clearCopyTimeout();
    copyTimeout.current = setTimeout(() => {
      clear();
      copyTimeout.current = null;
    }, 2000);
  };

  const invalidateCopyFeedback = () => {
    copyRequestRef.current += 1;
    clearCopyTimeout();
    setCopiedIdx(null);
    setCopiedAll(false);
    setCopyError(false);
  };

  useEffect(() => {
    try {
      const initial = generateUUID();
      setUuids((current) => current.length === 0 ? [initial] : current);
      setGenerationError("");
    } catch {
      setGenerationError("Secure random generation is unavailable in this browser.");
    }
  }, []);

  const format = (uuid: string) => {
    let result = uppercase ? uuid.toUpperCase() : uuid;
    if (noDashes) result = result.replace(/-/g, "");
    return result;
  };

  const generate = useCallback(() => {
    if (!/^\d+$/.test(count) || !Number.isSafeInteger(Number(count)) || Number(count) < 1 || Number(count) > 100) {
      setUuids([]);
      setGenerationError("Enter a whole number from 1 to 100.");
      setGenerationAnnouncement("");
      invalidateCopyFeedback();
      return;
    }
    try {
      const newUuids = Array.from({ length: Number(count) }, () => generateUUID());
      setUuids(newUuids);
      setGenerationError("");
      invalidateCopyFeedback();
      setGenerationAnnouncement("");
      requestAnimationFrame(() => setGenerationAnnouncement(`Generated ${newUuids.length} UUID${newUuids.length === 1 ? "" : "s"}.`));
    } catch {
      setUuids([]);
      setGenerationError("Secure random generation is unavailable in this browser.");
      setGenerationAnnouncement("");
      invalidateCopyFeedback();
    }  }, [count]);

  const updateFormat = (update: () => void) => {
    update();
    invalidateCopyFeedback();
  };

  const copyOne = async (uuid: string, idx: number) => {
    const request = ++copyRequestRef.current;
    clearCopyTimeout();
    setCopiedIdx(null);
    setCopiedAll(false);
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(format(uuid));
      if (copyRequestRef.current !== request) return;
      setCopiedIdx(idx);
      scheduleCopyClear(() => {
        if (copyRequestRef.current === request) setCopiedIdx((current) => current === idx ? null : current);
      });
    } catch {
      if (copyRequestRef.current !== request) return;
      setCopyError(true);
    }
  };

  const copyAll = async () => {
    const request = ++copyRequestRef.current;
    clearCopyTimeout();
    setCopiedIdx(null);
    setCopiedAll(false);
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(uuids.map(format).join("\n"));
      if (copyRequestRef.current !== request) return;
      setCopiedAll(true);
      scheduleCopyClear(() => {
        if (copyRequestRef.current === request) setCopiedAll(false);
      });
    } catch {
      if (copyRequestRef.current !== request) return;
      setCopyError(true);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-violet-700 dark:text-violet-300">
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
              <label htmlFor="uuid-count" className="text-sm font-medium text-gray-600 dark:text-gray-400">{t("tools.uuidGenerator.count")}</label>
              <input
                id="uuid-count"
                type="number"
                min={1}
                max={100}
                value={count}
                onChange={(e) => { setCount(e.target.value); setUuids([]); setGenerationError(""); setCopiedIdx(null); setCopiedAll(false); setCopyError(false); }}
                className="min-w-0 w-20 min-h-11 px-3 py-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-mono text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900"
              />
            </div>
            <label className="flex min-h-11 items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={uppercase} onChange={(e) => updateFormat(() => setUppercase(e.target.checked))} className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" />
              {t("tools.uuidGenerator.uppercase")}
            </label>
            <label className="flex min-h-11 items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={noDashes} onChange={(e) => updateFormat(() => setNoDashes(e.target.checked))} className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" />
              {t("tools.uuidGenerator.noDashes")}
            </label>
            <button
              onClick={generate}
              type="button"
              className="ml-auto min-h-11 px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-full transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900"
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
              <button type="button" onClick={copyAll} className="min-h-11 flex items-center gap-1 text-sm text-violet-700 hover:text-violet-800 dark:text-violet-300 dark:hover:text-violet-200 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900">
                {copiedAll ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedAll ? t("tools.uuidGenerator.copied") : t("tools.uuidGenerator.copyAll")}
              </button>
            </div>
          )}
          {generationError && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{generationError}</p>}
          {copyError && <p role="alert" className="text-sm text-red-600">Clipboard unavailable. Select and copy manually.</p>}
          {generationAnnouncement && <p role="status" aria-live="polite" className="sr-only">{generationAnnouncement}</p>}          {uuids.map((uuid, i) => (
            <div
              key={i}
              className="flex min-w-0 items-center gap-3 p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl group hover:border-violet-400 transition-colors"
            >
              <span className="text-xs text-gray-500 dark:text-gray-400 w-6 text-right font-mono">{i + 1}</span>
              <code className="min-w-0 flex-1 font-mono text-sm break-all">{format(uuid)}</code>
              <button
                onClick={() => copyOne(uuid, i)}
                aria-label={`${copiedIdx === i ? "Copied" : "Copy UUID"} ${i + 1}`}
                type="button"
                className="min-h-11 min-w-11 shrink-0 flex items-center justify-center transition-opacity text-violet-700 hover:text-violet-800 dark:text-violet-300 dark:hover:text-violet-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900"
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
                <div className="w-8 h-8 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">{i}</div>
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
              <div className="flex items-center gap-2 mb-2 font-bold text-violet-600 dark:text-violet-300">{f.icon} <span>{t(`tools.uuidGenerator.features.${f.titleKey}`)}</span></div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t(`tools.uuidGenerator.features.${f.descKey}`)}</p>
            </div>
          ))}
        </div>

        <h3>{t("tools.uuidGenerator.privacy.title")}</h3>
        <p>{t("tools.uuidGenerator.privacy.desc")}</p>

        <h3 className="flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-violet-600 dark:text-violet-300" />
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

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
