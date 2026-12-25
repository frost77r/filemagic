"use client";
import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

export default function BaseConverter() {
  const { t } = useI18n();
  const [value, setValue] = useState("255");
  const [source, setSource] = useState(10);
  const results = useMemo(() => {
    // Bound parsing work for pasted or programmatically supplied oversized values.
    if (value.length > 256) return null;
    const trimmed = value.trim();
    if (!trimmed) return null;
    const sign = trimmed.startsWith("-") ? -1 : 1;
    const unsigned = trimmed.replace(/^[+-]/, "");
    const prefix = unsigned.match(/^0([xob])/i)?.[1]?.toLowerCase();
    const prefixBase = prefix === "x" ? 16 : prefix === "o" ? 8 : prefix === "b" ? 2 : null;
    if (prefixBase !== null && prefixBase !== source) return null;
    const normalized = prefixBase === source ? unsigned.slice(2) : unsigned;
    if (!normalized) return null;
    let magnitude = 0;
    for (const char of normalized.toLowerCase()) {
      const digit = parseInt(char, 36);
      if (!Number.isInteger(digit) || digit < 0 || digit >= source) return null;
      magnitude = magnitude * source + digit;
      if (!Number.isSafeInteger(magnitude)) return null;
    }
    const decimal = sign * magnitude;
    return [2, 8, 10, 16].map((base) => ({ base, value: decimal.toString(base).toUpperCase() }));
  }, [value, source]);
  return <main className="container mx-auto max-w-4xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t("baseN.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("baseN.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="rounded-2xl border bg-white p-5 dark:bg-gray-900"><label className="block font-medium">{t("baseN.input")}<input value={value} maxLength={257} onChange={e=>setValue(e.target.value)} className="mt-2 block min-h-11 min-w-0 w-full rounded-lg border bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-gray-800" /><span className="mt-1 block text-xs text-gray-500">{value.length}/256 characters</span></label><label className="mt-4 block font-medium">{t("baseN.source")}<select value={source} onChange={e=>setSource(Number(e.target.value))} className="mt-2 block min-h-11 min-w-0 w-full rounded-lg border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-gray-800">{[2,8,10,16].map(base=><option key={base} value={base}>{base}</option>)}</select></label><div className="mt-5 grid gap-3 sm:grid-cols-2">{[2,8,10,16].map(base=><div key={base} className="rounded-lg border p-4"><div className="text-sm text-gray-600 dark:text-gray-400">{t("baseN.base")} {base}</div><code className="break-all text-lg">{results?.find(r=>r.base===base)?.value ?? "—"}</code></div>)}</div>{!results&&<p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">{t("baseN.invalid")}</p>}</section><div className="mt-10"><RelatedTools currentPath="/base-converter" /></div></main>;
}
