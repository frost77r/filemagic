"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
import { Clock, Copy, Check, ShieldCheck, Zap, HelpCircle, ArrowRightLeft, RefreshCw, Globe, Binary, Palette } from "lucide-react";
import Link from "next/link";

export default function TimestampConverter() {
  const { t } = useI18n();
  const [timestamp, setTimestamp] = useState("");
  const [dateInput, setDateInput] = useState("");
  const [timestampUnit, setTimestampUnit] = useState<"auto" | "seconds" | "milliseconds">("auto");
  const [convertedDate, setConvertedDate] = useState("");
  const [now, setNow] = useState(Math.floor(Date.now() / 1000));
  const [copied, setCopied] = useState<string | null>(null);
  const [error, setError] = useState("");
  const copyRequest = useRef(0);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetCopyState = () => {
    copyRequest.current++;
    if (copyTimer.current !== null) {
      clearTimeout(copyTimer.current);
      copyTimer.current = null;
    }
    setCopied(null);
  };

  useEffect(() => () => {
    if (copyTimer.current !== null) clearTimeout(copyTimer.current);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setNow(Math.floor(Date.now() / 1000)), 1000);
    return () => clearInterval(interval);
  }, []);

  const copyValue = async (text: string, label: string) => {
    const request = ++copyRequest.current;
    if (copyTimer.current !== null) {
      clearTimeout(copyTimer.current);
      copyTimer.current = null;
    }
    setCopied(null);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(text);
      if (request !== copyRequest.current) return;
      setCopied(label);
      setError("");
      copyTimer.current = setTimeout(() => {
        if (request === copyRequest.current) setCopied(null);
        copyTimer.current = null;
      }, 2000);
    } catch {
      if (request === copyRequest.current) setError("Clipboard unavailable. Select and copy the value manually.");
    }
  };

  const tsToDate = () => {
    resetCopyState();
    const value = timestamp.trim();
    if (value.length > 32) {
      setConvertedDate("");
      setError("Timestamp is too long. Enter a safe integer in seconds or milliseconds.");
      return;
    }
    if (!/^[+-]?\d+$/.test(value)) {
      setConvertedDate("");
      setError("Enter a whole Unix timestamp in seconds or milliseconds.");
      return;
    }
    const numeric = Number(value);
    if (!Number.isSafeInteger(numeric)) {
      setConvertedDate("");
      setError("Timestamp must be a safe integer.");
      return;
    }
    const ms = timestampUnit === "seconds" ? numeric * 1000 : timestampUnit === "milliseconds" ? numeric : Math.abs(numeric) >= 1e12 ? numeric : numeric * 1000;
    const d = new Date(ms);
    if (!Number.isFinite(ms) || isNaN(d.getTime())) {
      setConvertedDate("");
      setError("Timestamp is outside the supported date range.");
      return;
    }
    setConvertedDate(d.toISOString());
    setError("");
  };

  const dateToTs = () => {
    resetCopyState();
    setConvertedDate("");
    if (!/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}(?::\d{2})?$/.test(dateInput)) {
      setTimestamp("");
      setError("Choose a valid local date and time.");
      return;
    }
    const d = new Date(dateInput.replace(" ", "T"));
    if (isNaN(d.getTime())) {
      setTimestamp("");
      setError("Choose a valid local date and time.");
      return;
    }
    const [datePart, timePart] = dateInput.split(" ");
    const [year, month, day] = datePart.split("-").map(Number);
    const [hour, minute, second = 0] = timePart.split(":").map(Number);
    if (d.getFullYear() !== year || d.getMonth() + 1 !== month || d.getDate() !== day || d.getHours() !== hour || d.getMinutes() !== minute || d.getSeconds() !== second) {
      setTimestamp("");
      setError("Choose a valid local date and time.");
      return;
    }
    setTimestampUnit("seconds");
    setTimestamp(Math.floor(d.getTime() / 1000).toString());
    setConvertedDate("");
    setError("");
  };

  const useNow = () => {
    resetCopyState();
    setTimestampUnit("seconds");
    setTimestamp(now.toString());
    setConvertedDate("");
    setError("");
  };

  const nowDate = new Date(now * 1000);
  const nowFormats = [
    { label: "Unix", value: now.toString() },
    { label: "ISO 8601", value: nowDate.toISOString() },
    { label: "UTC", value: nowDate.toUTCString() },
    { label: "Local", value: nowDate.toLocaleString() },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-amber-600 to-orange-400 bg-clip-text text-transparent">
          {t("tools.timestampConverter.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.timestampConverter.subtitle")}
        </p>
        <PrivacyBadge localProcessing={true} />
      </div>

      <div className="max-w-3xl mx-auto mb-16 space-y-8">
        {/* Live Clock */}
        <div className="p-6 bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl text-white shadow-lg shadow-amber-500/20">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="w-6 h-6" />
            <span className="font-bold text-lg">{t("tools.timestampConverter.currentTime")}</span>
          </div>
          <p className="text-4xl font-black font-mono">{now}</p>
          <p className="text-amber-100 mt-1 text-sm">{nowDate.toISOString()}</p>
        </div>

        {/* Current time formats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {nowFormats.map((f) => (
            <button
              key={f.label}
              type="button"
              onClick={() => copyValue(f.value, f.label)}
              className="p-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-left hover:border-amber-400 transition-colors"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{f.label}</span>
              <p className="text-xs font-mono mt-1 truncate">{f.value}</p>
              {copied === f.label && <span role="status" className="mt-1 block text-xs text-amber-600">{t("tools.timestampConverter.copied")}</span>}
            </button>
          ))}
        </div>

        {/* Converter */}
        <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 space-y-6">
          {/* Timestamp to Date */}
          <div>
            <label className="text-sm font-medium text-gray-500 mb-2 block">{t("tools.timestampConverter.timestampToDate")}</label>
            <div className="flex gap-3">
              <select
                aria-label="Timestamp unit"
                value={timestampUnit}
                onChange={(e) => { resetCopyState(); setTimestampUnit(e.target.value as "auto" | "seconds" | "milliseconds"); setConvertedDate(""); setError(""); }}
                className="rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-3 text-sm"
              >
                <option value="auto">Auto-detect</option>
                <option value="seconds">Seconds</option>
                <option value="milliseconds">Milliseconds</option>
              </select>
              <input
                type="text"
                maxLength={32}
                inputMode="numeric"
                value={timestamp}
                onChange={(e) => { resetCopyState(); setTimestamp(e.target.value); setConvertedDate(""); setError(""); }}
                placeholder={t("tools.timestampConverter.timestampPlaceholder")}
                className="flex-1 px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-mono focus:ring-2 focus:ring-amber-500 outline-none"
              />
              <button onClick={useNow} className="px-4 py-3 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-xl font-medium text-sm hover:bg-amber-200 transition-colors flex items-center gap-1">
                <RefreshCw className="w-4 h-4" /> {t("tools.timestampConverter.useNow")}
              </button>
              <button onClick={tsToDate} className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-semibold transition-colors">
                {t("tools.timestampConverter.convert")}
              </button>
            </div>
            {convertedDate && (
              <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl font-mono text-sm flex items-center justify-between">
                <span>{convertedDate}</span>
                <button type="button" aria-label="Copy converted date" onClick={() => void copyValue(convertedDate, "date")} className="text-amber-600 hover:text-amber-700">
                  {copied === "date" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            )}
            {error && <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">{error}</p>}
          </div>

          <div className="border-t border-gray-100 dark:border-gray-800" />

          {/* Date to Timestamp */}
          <div>
            <label className="text-sm font-medium text-gray-500 mb-2 block">{t("tools.timestampConverter.dateToTimestamp")}</label>
            <div className="flex gap-3">
              <input
                type="datetime-local"
                value={dateInput.replace(" ", "T").slice(0, 19)}
                onChange={(e) => { resetCopyState(); setDateInput(e.target.value.replace("T", " ")); setTimestamp(""); setConvertedDate(""); setError(""); }}
                className="flex-1 px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-amber-500 outline-none"
              />
              <button onClick={dateToTs} className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-semibold transition-colors">
                {t("tools.timestampConverter.convert")}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* SEO Content */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2>{t("tools.timestampConverter.whyTitle")}</h2>
        <p>{t("tools.timestampConverter.intro.p1")}</p>
        <p>{t("tools.timestampConverter.intro.p2")}</p>

        <h3>{t("tools.timestampConverter.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-4">
                <div className="w-8 h-8 bg-amber-100 dark:bg-amber-900/30 text-amber-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">{i}</div>
                <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t(`tools.timestampConverter.howTo.step${i}`) }} />
              </div>
            ))}
          </div>
        </div>

        <h3>{t("tools.timestampConverter.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          {[
            { icon: <Clock className="w-5 h-5" />, titleKey: "item1Title", descKey: "item1Desc" },
            { icon: <ArrowRightLeft className="w-5 h-5" />, titleKey: "item2Title", descKey: "item2Desc" },
            { icon: <Zap className="w-5 h-5" />, titleKey: "item3Title", descKey: "item3Desc" },
            { icon: <ShieldCheck className="w-5 h-5" />, titleKey: "item4Title", descKey: "item4Desc" },
          ].map((f, i) => (
            <div key={i} className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2 mb-2 font-bold text-amber-600">{f.icon} <span>{t(`tools.timestampConverter.features.${f.titleKey}`)}</span></div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t(`tools.timestampConverter.features.${f.descKey}`)}</p>
            </div>
          ))}
        </div>

        <h3>{t("tools.timestampConverter.privacy.title")}</h3>
        <p>{t("tools.timestampConverter.privacy.desc")}</p>

        <h3 className="flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-amber-600" />
          {t("tools.timestampConverter.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
              <h4 className="font-bold text-lg mb-2">{t(`tools.timestampConverter.faq.q${i}`)}</h4>
              <p className="text-gray-600 dark:text-gray-400">{t(`tools.timestampConverter.faq.a${i}`)}</p>
            </div>
          ))}
        </div>

        <RelatedTools currentPath="/timestamp-converter" />

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
