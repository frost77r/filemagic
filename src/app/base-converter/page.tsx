"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
import { Check, Copy } from "lucide-react";

export default function BaseConverter() {
  const { t } = useI18n();
  const [value, setValue] = useState("255");
  const [source, setSource] = useState(10);
  const [copiedBase, setCopiedBase] = useState<number | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyRequest = useRef(0);
  const resetCopy = () => {
    copyRequest.current++;
    if (copyTimer.current !== null) clearTimeout(copyTimer.current);
    copyTimer.current = null;
    setCopiedBase(null);
  };
  useEffect(() => () => {
    copyRequest.current++;
    if (copyTimer.current !== null) clearTimeout(copyTimer.current);
  }, []);
  const copyResult = async (base: number, text: string) => {
    if (!text) return;
    const request = ++copyRequest.current;
    if (copyTimer.current !== null) clearTimeout(copyTimer.current);
    copyTimer.current = null;
    setCopiedBase(null);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(text);
      if (request !== copyRequest.current) return;
      setCopiedBase(base);
      copyTimer.current = setTimeout(() => {
        if (request === copyRequest.current) setCopiedBase(null);
        copyTimer.current = null;
      }, 1800);
    } catch {
      if (request === copyRequest.current) setCopiedBase(null);
    }
  };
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
  return <main className="container mx-auto max-w-4xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-3xl font-extrabold sm:text-4xl">{t("baseN.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("baseN.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="rounded-2xl border bg-white p-5 dark:bg-gray-900"><label className="block font-medium">{t("baseN.input")}<input aria-invalid={!results} aria-describedby={!results ? "base-converter-error" : undefined} value={value} maxLength={257} onChange={e=>{resetCopy();setValue(e.target.value);}} className="mt-2 block min-h-11 min-w-0 w-full rounded-lg border bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900" /><span className="mt-1 block text-xs text-gray-500">{value.length}/256 characters</span></label><label className="mt-4 block font-medium">{t("baseN.source")}<select aria-invalid={!results} aria-describedby={!results ? "base-converter-error" : undefined} value={source} onChange={e=>{resetCopy();setSource(Number(e.target.value));}} className="mt-2 block min-h-11 min-w-0 w-full rounded-lg border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900">{[2,8,10,16].map(base=><option key={base} value={base}>{base}</option>)}</select></label><div className="mt-5 grid gap-3 sm:grid-cols-2">{[2,8,10,16].map(base=>{const result=results?.find(r=>r.base===base)?.value;return <div key={base} className="flex items-center justify-between gap-3 rounded-lg border p-4"><div className="min-w-0"><div className="text-sm text-gray-600 dark:text-gray-400">{t("baseN.base")} {base}</div><code className="break-all text-lg">{result ?? "—"}</code></div><button type="button" disabled={!result} onClick={()=>void copyResult(base,result ?? "")} aria-label={`Copy base ${base} result`} title={copiedBase===base?"Copied":"Copy"} className="min-h-11 shrink-0 rounded-md p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white">{copiedBase===base?<Check className="h-4 w-4" />:<Copy className="h-4 w-4" />}{copiedBase===base&&<span role="status" className="sr-only">Copied</span>}</button></div>;})}</div>{!results&&<p id="base-converter-error" role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">{t("baseN.invalid")}</p>}</section><div className="mt-10"><RelatedTools currentPath="/base-converter" /></div></main>;
}
