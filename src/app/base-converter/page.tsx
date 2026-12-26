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
    const normalized = value.trim().replace(/^0[xob]/i, "");
    if (!normalized) return null;
    let decimal = 0;
    for (const char of normalized.toLowerCase()) {
      const digit = parseInt(char, 36);
      if (!Number.isInteger(digit) || digit >= source) return null;
      decimal = decimal * source + digit;
      if (!Number.isSafeInteger(decimal)) return null;
    }
    return [2, 8, 10, 16].map((base) => ({ base, value: decimal.toString(base).toUpperCase() }));
  }, [value, source]);
  return <main className="container mx-auto max-w-4xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-3xl font-extrabold sm:text-4xl">{t("baseN.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("baseN.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="rounded-2xl border bg-white p-5 dark:bg-gray-900"><label className="block font-medium">{t("baseN.input")}<input aria-invalid={!results} aria-describedby={!results ? "base-converter-error" : undefined} value={value} onChange={e=>setValue(e.target.value)} className="mt-2 block min-h-11 min-w-0 w-full rounded-lg border bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900" /></label><label className="mt-4 block font-medium">{t("baseN.source")}<select aria-invalid={!results} aria-describedby={!results ? "base-converter-error" : undefined} value={source} onChange={e=>setSource(Number(e.target.value))} className="mt-2 block min-h-11 min-w-0 w-full rounded-lg border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900">{[2,8,10,16].map(base=><option key={base} value={base}>{base}</option>)}</select></label><div className="mt-5 grid gap-3 sm:grid-cols-2">{[2,8,10,16].map(base=><div key={base} className="rounded-lg border p-4"><div className="text-sm text-gray-600 dark:text-gray-400">{t("baseN.base")} {base}</div><code className="break-all text-lg">{results?.find(r=>r.base===base)?.value ?? "—"}</code></div>)}</div>{!results&&<p id="base-converter-error" role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">{t("baseN.invalid")}</p>}</section><div className="mt-10"><RelatedTools currentPath="/base-converter" /></div></main>;
}
