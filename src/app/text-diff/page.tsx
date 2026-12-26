"use client";
import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

function diffLines(a: string, b: string) {
  const left = a.split(/\r\n|\n|\r/), right = b.split(/\r\n|\n|\r/);
  // LCS gives a compact, readable line-level edit script for typical pasted snippets.
  if (left.length * right.length > 250000) return [...left.map((text, i) => ({ kind: "remove", text, key: `a${i}` })), ...right.map((text, i) => ({ kind: "add", text, key: `b${i}` }))];
  const dp = Array.from({ length: left.length + 1 }, () => new Uint32Array(right.length + 1));
  for (let i = left.length - 1; i >= 0; i--) for (let j = right.length - 1; j >= 0; j--) dp[i][j] = left[i] === right[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out: {kind:string;text:string;key:string}[] = []; let i = 0, j = 0;
  while (i < left.length || j < right.length) {
    if (i < left.length && j < right.length && left[i] === right[j]) { out.push({ kind: "same", text: left[i], key: `s${i}` }); i++; j++; }
    else if (i < left.length && (j === right.length || dp[i + 1][j] >= dp[i][j + 1])) out.push({ kind: "remove", text: left[i], key: `a${i++}` });
    else out.push({ kind: "add", text: right[j], key: `b${j++}` });
  }
  return out;
}
export default function TextDiff() {
  const { t } = useI18n(); const [left, setLeft] = useState(""); const [right, setRight] = useState("");
  const lines = useMemo(() => diffLines(left, right), [left, right]);
  return <main className="container mx-auto max-w-6xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t("diff.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("diff.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="rounded-2xl border bg-white p-5 dark:bg-gray-900"><div className="grid min-w-0 gap-4 md:grid-cols-2"><label className="min-w-0 font-medium">{t("diff.original")}<textarea aria-label={t("diff.original")} value={left} onChange={e=>setLeft(e.target.value)} rows={12} className="mt-2 block min-h-11 w-full min-w-0 rounded-lg border border-gray-300 bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" /></label><label className="min-w-0 font-medium">{t("diff.changed")}<textarea aria-label={t("diff.changed")} value={right} onChange={e=>setRight(e.target.value)} rows={12} className="mt-2 block min-h-11 w-full min-w-0 rounded-lg border border-gray-300 bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" /></label></div><h2 className="mb-2 mt-6 font-bold">{t("diff.result")}</h2><pre tabIndex={0} className="overflow-auto rounded-lg bg-gray-950 p-4 text-sm text-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" aria-live="polite" aria-label={t("diff.result")}>{lines.map(line=><div key={line.key} className={line.kind==="add"?"bg-green-900/60 text-green-200":line.kind==="remove"?"bg-red-900/60 text-red-200":""}><span className="mr-3 select-none text-gray-500 opacity-70 dark:text-gray-400">{line.kind==="add"?"+":line.kind==="remove"?"−":" "}</span>{line.text||" "}</div>)}</pre></section><div className="mt-10"><RelatedTools currentPath="/text-diff" /></div></main>;
}
export {};
