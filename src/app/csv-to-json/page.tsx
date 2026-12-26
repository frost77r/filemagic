"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

function parseCsv(text: string): { cells: string[]; blank: boolean }[] {
  const rows: { cells: string[]; blank: boolean }[] = []; let row: string[] = []; let cell = ""; let quoted = false; let afterQuote = false; let rowHasSyntax = false;
  const pushRow = (cells: string[], blank: boolean) => {
    if (rows.length >= 20_001) throw new Error("CSV has too many rows.");
    rows.push({ cells, blank });
  };
  for (let i = 0; i < text.length; i++) {
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      rowHasSyntax = true;
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') { quoted = false; afterQuote = true; }
      else cell += ch;
    } else if (afterQuote) {
      if (ch === ",") { row.push(cell); cell = ""; afterQuote = false; rowHasSyntax = true; }
      else if (ch === "\r" || ch === "\n") { row.push(cell); pushRow(row, !rowHasSyntax); row = []; cell = ""; afterQuote = false; rowHasSyntax = false; if (ch === "\r" && text[i + 1] === "\n") i++; }
      else throw new Error("Unexpected character after closing quote.");
    } else if (ch === '"') {
      if (cell !== "") throw new Error("Quote must start at the beginning of a field.");
      quoted = true; rowHasSyntax = true;
    } else if (ch === ",") { row.push(cell); cell = ""; rowHasSyntax = true; }
    else if (ch === "\r" || ch === "\n") { row.push(cell); pushRow(row, !rowHasSyntax); row = []; cell = ""; rowHasSyntax = false; if (ch === "\r" && text[i + 1] === "\n") i++; }
    else { cell += ch; rowHasSyntax = true; }
  }
  if (quoted) throw new Error("Unclosed quoted field.");
  if (cell !== "" || row.length || afterQuote || rowHasSyntax) { row.push(cell); pushRow(row, false); }
  return rows;
}
function convert(input: string): string {
  if (input.length > 200_000) throw new Error("Input exceeds the 200,000-character limit.");
  const csv = input.replace(/^﻿/, "");
  if (csv.length > 1_000_000) throw new Error("CSV input is too large.");
  if (!csv.trim()) return "[]";
  const rows = parseCsv(csv);
  if (rows.length > 20_001) throw new Error("CSV has too many rows.");
  const headers = rows[0]?.cells;
  if (!headers || headers.length > 500 || headers.some(h => !h.trim()) || new Set(headers).size !== headers.length) throw new Error("Invalid headers.");
  const objects: Record<string, string>[] = [];
  for (const [index, { cells: row, blank }] of rows.slice(1).entries()) {
    if (blank) continue;
    if (row.length > headers.length) throw new Error(`Row ${index + 2} has too many columns.`);
    const object = Object.create(null) as Record<string, string>;
    headers.forEach((header, i) => { object[header] = row[i] ?? ""; });
    objects.push(object);
  }
  return JSON.stringify(objects, null, 2);
}
function download(text: string, filename: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "application/json;charset=utf-8" }));
  const anchor = document.createElement("a"); anchor.href = url; anchor.download = filename; anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export default function CsvToJson() {
  const { t } = useI18n(); const [input, setInput] = useState("name,score\nAda,42\nLin,37"); const [notice, setNotice] = useState(""); const copyRequest = useRef(0); const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null); const clearNotice = () => { if (noticeTimer.current !== null) clearTimeout(noticeTimer.current); noticeTimer.current = null; setNotice(""); }; const showNotice = (message: string) => { if (noticeTimer.current !== null) clearTimeout(noticeTimer.current); setNotice(message); noticeTimer.current = setTimeout(() => { setNotice(""); noticeTimer.current = null; }, 1800); }; useEffect(() => () => { copyRequest.current++; if (noticeTimer.current !== null) clearTimeout(noticeTimer.current); }, []);
  const result = useMemo(() => { try { return { json: convert(input), error: "" }; } catch { return { json: "", error: input.trim() ? t("csvJson.invalid") : "" }; } }, [input, t]);
  async function copy() { const request = ++copyRequest.current; try { if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable"); await navigator.clipboard.writeText(result.json); if (request === copyRequest.current) showNotice("Copied."); } catch { if (request === copyRequest.current) showNotice("Copy failed. Check clipboard permissions."); } }
  return <main className="container mx-auto max-w-4xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t("csvJson.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("csvJson.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 dark:border-gray-800 dark:bg-gray-900"><div className="grid min-w-0 gap-4 md:grid-cols-2"><label className="min-w-0">{t("csvJson.input")}<textarea aria-label={t("csvJson.input")} aria-invalid={!!result.error} aria-describedby={result.error ? "csv-json-error" : undefined} value={input} onChange={e => { copyRequest.current++; setInput(e.target.value); clearNotice(); }} rows={12} className="mt-2 block min-w-0 w-full max-w-full rounded-lg border border-gray-300 bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" /></label><label className="min-w-0">{t("csvJson.output")}<textarea aria-label={t("csvJson.output")} readOnly value={result.json} rows={12} className="mt-2 block min-w-0 w-full max-w-full rounded-lg border border-gray-300 bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" /></label></div>{result.error && <p id="csv-json-error" role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">{result.error}</p>}<div className="mt-4 flex flex-wrap gap-3"><button type="button" disabled={!!result.error} onClick={copy} className="min-h-11 rounded-lg bg-blue-600 px-4 py-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 disabled:opacity-50 dark:focus-visible:ring-offset-gray-900">Copy JSON</button><button type="button" disabled={!!result.error} onClick={() => { copyRequest.current++; try { download(result.json, "converted.json"); showNotice("Download started."); } catch { showNotice("Download failed."); } }} className="min-h-11 rounded-lg border border-gray-300 px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 disabled:opacity-50 dark:border-gray-700 dark:focus-visible:ring-offset-gray-900">Download JSON</button></div>{notice && <p role="status" className="mt-3 text-sm">{notice}</p>}</section><div className="mt-10"><RelatedTools currentPath="/csv-to-json" /></div></main>;
}
