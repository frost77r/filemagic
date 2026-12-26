"use client";

import { useState, useEffect, useCallback } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
import { Clock, Copy, Check, ShieldCheck, Zap, HelpCircle, ArrowRightLeft, RefreshCw, Globe, Binary, Palette } from "lucide-react";
import Link from "next/link";

export default function TimestampConverter() {
  const { t } = useI18n();
  const [timestamp, setTimestamp] = useState("");
  const [dateStr, setDateStr] = useState("");
  const [timestampUnit, setTimestampUnit] = useState<"auto" | "seconds" | "milliseconds">("auto");
  const [timestampError, setTimestampError] = useState(false);
  const [dateError, setDateError] = useState(false);
  const [now, setNow] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);
  const [copyError, setCopyError] = useState(false);

  useEffect(() => {
    const updateNow = () => setNow(Math.floor(Date.now() / 1000));
    updateNow();
    const interval = setInterval(updateNow, 1000);
    return () => clearInterval(interval);
  }, []);

  const copyValue = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setCopyError(false);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
      setCopyError(true);
    }
  };

  const tsToDate = () => {
    setDateError(false);
    const value = timestamp.trim();
    if (!/^[+-]?\d+$/.test(value)) {
      setDateStr("");
      setTimestampError(true);
      return;
    }
    const ts = Number(value);
    if (!Number.isSafeInteger(ts)) {
      setDateStr("");
      setTimestampError(true);
      return;
    }
    const ms = timestampUnit === "milliseconds" ? ts : timestampUnit === "seconds" ? ts * 1000 : Math.abs(ts) >= 1e12 ? ts : ts * 1000;
    const d = new Date(ms);
    if (isNaN(d.getTime())) {
      setDateStr("");
      setTimestampError(true);
      return;
    }
    setTimestampError(false);
    const pad = (part: number) => String(part).padStart(2, "0");
    setDateStr(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`);
  };

  const dateToTs = () => {
    const match = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})(?::(\d{2}))?$/.exec(dateStr);
    if (!match) { setTimestamp(""); setDateError(true); return; }
    const [, year, month, day, hour, minute, secondText = "0"] = match;
    const yearNumber = Number(year);
    const monthNumber = Number(month) - 1;
    const dayNumber = Number(day);
    const hourNumber = Number(hour);
    const minuteNumber = Number(minute);
    const secondNumber = Number(secondText);
    const d = new Date(0);
    d.setFullYear(yearNumber, monthNumber, dayNumber);
    d.setHours(hourNumber, minuteNumber, secondNumber, 0);
    if (d.getFullYear() !== yearNumber || d.getMonth() !== monthNumber || d.getDate() !== dayNumber || d.getHours() !== hourNumber || d.getMinutes() !== minuteNumber || d.getSeconds() !== secondNumber) { setTimestamp(""); setDateError(true); return; }
    const timestampValue = timestampUnit === "milliseconds" ? d.getTime() : Math.floor(d.getTime() / 1000);
    setTimestamp(timestampValue.toString());
    setTimestampError(false);
    setDateError(false);
  };

  const useNow = () => {
    setTimestamp((timestampUnit === "milliseconds" ? now * 1000 : now).toString());
    setDateStr("");
    setTimestampError(false);
    setDateError(false);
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
              onClick={() => copyValue(f.value, f.label)}
              className="p-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-left hover:border-amber-400 transition-colors"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{f.label}</span>
              <p className="text-xs font-mono mt-1 truncate">{f.value}</p>
            </button>
          ))}
        </div>

        {/* Converter */}
        <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 space-y-6">
          {/* Timestamp to Date */}
          <div>
            <label className="text-sm font-medium text-gray-500 mb-2 block">{t("tools.timestampConverter.timestampToDate")}</label>
            <div className="flex gap-3">
              <input
                type="text"
                value={timestamp}
                onChange={(e) => { setTimestamp(e.target.value); setDateStr(""); setTimestampError(false); setDateError(false); }}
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
            <label className="mt-3 flex flex-wrap items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              Timestamp unit
              <select value={timestampUnit} onChange={(e) => { setTimestampUnit(e.target.value as "auto" | "seconds" | "milliseconds"); setTimestamp(""); setDateStr(""); setTimestampError(false); setDateError(false); setCopied(null); setCopyError(false); }} className="rounded-lg border bg-gray-50 px-3 py-2 dark:bg-gray-800">
                <option value="auto">Auto-detect (12+ digits = milliseconds)</option>
                <option value="seconds">Seconds</option>
                <option value="milliseconds">Milliseconds</option>
              </select>
            </label>
            {dateError && <p role="alert" className="mt-2 text-sm text-red-600">Enter a valid local date and time.</p>}
            {timestampError && <p role="alert" className="mt-2 text-sm text-red-600">Enter a whole timestamp within the supported date range.</p>}
            {copyError && <p role="alert" className="mt-3 text-sm text-red-600">Clipboard unavailable. Select and copy manually.</p>}
            {dateStr && (
              <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl font-mono text-sm flex items-center justify-between">
                <span>{dateStr}</span>
                <button onClick={() => copyValue(dateStr, "date")} className="text-amber-600 hover:text-amber-700">
                  {copied === "date" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            )}
          </div>

          <div className="border-t border-gray-100 dark:border-gray-800" />

          {/* Date to Timestamp */}
          <div>
            <label className="text-sm font-medium text-gray-500 mb-2 block">{t("tools.timestampConverter.dateToTimestamp")}</label>
            <div className="flex gap-3">
              <input
                type="datetime-local"
                value={dateStr.replace(" ", "T").slice(0, 19)}
                onChange={(e) => { setDateStr(e.target.value.replace("T", " ")); setTimestamp(""); setTimestampError(false); setDateError(false); }}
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
