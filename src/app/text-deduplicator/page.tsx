"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

const MAX_INPUT_LENGTH = 100_000;

export default function TextDeduplicator() {
  const { t } = useI18n(); const [input, setInput] = useState(""); const [sort, setSort] = useState(false); const [ignoreCase, setIgnoreCase] = useState(false);
  const [notice, setNotice] = useState(""); const copyRequest = useRef(0); const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  function clearNotice() { copyRequest.current++; if (noticeTimer.current !== null) { clearTimeout(noticeTimer.current); noticeTimer.current = null; } setNotice(""); }
  useEffect(() => () => { if (noticeTimer.current !== null) clearTimeout(noticeTimer.current); }, []);
  const tooLong = input.length > MAX_INPUT_LENGTH;
  const result = useMemo(() => {
    if (!input || tooLong) return { output: "", count: 0, removed: 0 };
    const lines = input.split(/\r\n|\n|\r/); const seen = new Set<string>(); const unique: string[] = [];
    for (const line of lines) { const key = ignoreCase ? line.toLocaleLowerCase() : line; if (!seen.has(key)) { seen.add(key); unique.push(line); } }
    const outputLines = sort ? [...unique].sort((a, b) => a.localeCompare(b)) : unique;
    return { output: outputLines.join("\n"), count: unique.length, removed: lines.length - unique.length };
  }, [input, sort, ignoreCase, tooLong]);
  async function copy() { const request = ++copyRequest.current; if (noticeTimer.current !== null) { clearTimeout(noticeTimer.current); noticeTimer.current = null; } setNotice(""); try { if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable"); await navigator.clipboard.writeText(result.output); if (request !== copyRequest.current) return; setNotice("Copied."); noticeTimer.current = setTimeout(() => { if (request === copyRequest.current) { setNotice(""); noticeTimer.current = null; } }, 2000); } catch { if (request === copyRequest.current) setNotice("Copy failed. Check clipboard permissions."); } }
  return <main className="container mx-auto max-w-4xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t("dedupe.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("dedupe.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="rounded-2xl border bg-white p-5 dark:bg-gray-900"><div className="mb-4 flex flex-wrap gap-4"><label className="flex items-center gap-2"><input type="checkbox" checked={sort} onChange={e => { setSort(e.target.checked); clearNotice(); }} />{t("dedupe.sort")}</label><label className="flex items-center gap-2"><input type="checkbox" checked={ignoreCase} onChange={e => { setIgnoreCase(e.target.checked); clearNotice(); }} />{t("dedupe.ignoreCase")}</label></div><div className="grid gap-4 md:grid-cols-2"><label>{t("dedupe.input")}<textarea aria-label={t("dedupe.input")} value={input} onChange={e => { setInput(e.target.value); clearNotice(); }} rows={12} maxLength={MAX_INPUT_LENGTH} className="mt-2 block w-full rounded-lg border bg-gray-50 p-3 font-mono dark:bg-gray-800" /><p className="mt-1 text-xs text-gray-500">{input.length.toLocaleString()} / {MAX_INPUT_LENGTH.toLocaleString()}</p></label><label>{t("dedupe.output")}<textarea aria-label={t("dedupe.output")} readOnly value={result.output} rows={12} className="mt-2 block w-full rounded-lg border bg-gray-50 p-3 font-mono dark:bg-gray-800" /></label></div><p className="mt-3 text-sm text-gray-600 dark:text-gray-400">{t("dedupe.count")}: {result.count} · {t("dedupe.removed")}: {result.removed}</p>{tooLong && <p role="alert" className="mt-2 text-sm text-red-600">Input exceeds the {MAX_INPUT_LENGTH.toLocaleString()} character limit. Shorten it to process the list.</p>}<div className="mt-4 flex flex-wrap gap-3"><button type="button" disabled={!result.output || tooLong} onClick={copy} className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50">{t("dedupe.copy")}</button><button type="button" disabled={!input} onClick={() => { setInput(""); clearNotice(); }} className="rounded-lg border px-4 py-2 disabled:opacity-50">{t("dedupe.clear")}</button></div>{notice && <p role="status" className="mt-3 text-sm">{notice}</p>}</section><div className="mt-10"><RelatedTools currentPath="/text-deduplicator" /></div></main>;
}
