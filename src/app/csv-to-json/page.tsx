"use client";
import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

function parseCsv(text: string): { cells: string[]; blank: boolean }[] {
  const rows: { cells: string[]; blank: boolean }[] = []; let row: string[] = []; let cell = ""; let quoted = false; let afterQuote = false; let rowHasSyntax = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      rowHasSyntax = true;
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') { quoted = false; afterQuote = true; }
      else cell += ch;
    } else if (afterQuote) {
      if (ch === ",") { row.push(cell); cell = ""; afterQuote = false; rowHasSyntax = true; }
      else if (ch === "\r" && text[i + 1] === "\n") { row.push(cell); rows.push({ cells: row, blank: !rowHasSyntax }); row = []; cell = ""; afterQuote = false; rowHasSyntax = false; i++; }
      else if (ch === "\n") { row.push(cell); rows.push({ cells: row, blank: !rowHasSyntax }); row = []; cell = ""; afterQuote = false; rowHasSyntax = false; }
      else throw new Error("Unexpected character after closing quote.");
    } else if (ch === '"') {
      if (cell !== "") throw new Error("Quote must start at the beginning of a field.");
      quoted = true; rowHasSyntax = true;
    } else if (ch === ",") { row.push(cell); cell = ""; rowHasSyntax = true; }
    else if (ch === "\r" && text[i + 1] === "\n") { row.push(cell); rows.push({ cells: row, blank: !rowHasSyntax }); row = []; cell = ""; rowHasSyntax = false; i++; }
    else if (ch === "\n") { row.push(cell); rows.push({ cells: row, blank: !rowHasSyntax }); row = []; cell = ""; rowHasSyntax = false; }
    else if (ch !== "\r") { cell += ch; rowHasSyntax = true; }
    else throw new Error("Unexpected carriage return.");
  }
  if (quoted) throw new Error("Unclosed quoted field.");
  if (cell !== "" || row.length || afterQuote || rowHasSyntax) { row.push(cell); rows.push({ cells: row, blank: false }); }
  return rows;
}
function convert(input: string): string {
  if (!input.trim()) return "[]";
  const rows = parseCsv(input.replace(/^﻿/, ""));
  const headers = rows[0]?.cells;
  if (!headers || headers.some(h => !h.trim()) || new Set(headers).size !== headers.length) throw new Error("Invalid headers.");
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
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}
export default function CsvToJson() {
  const { t } = useI18n(); const [input, setInput] = useState("name,score\nAda,42\nLin,37"); const [notice, setNotice] = useState("");
  const result = useMemo(() => { try { return { json: convert(input), error: "" }; } catch { return { json: "", error: input.trim() ? t("csvJson.invalid") : "" }; } }, [input, t]);
  async function copy() { try { await navigator.clipboard.writeText(result.json); setNotice("Copied."); } catch { setNotice("Copy failed. Check clipboard permissions."); } }
  return <main className="container mx-auto max-w-4xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t("csvJson.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("csvJson.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 dark:border-gray-800 dark:bg-gray-900"><div className="grid min-w-0 gap-4 md:grid-cols-2"><label className="min-w-0">{t("csvJson.input")}<textarea aria-label={t("csvJson.input")} aria-invalid={!!result.error} aria-describedby={result.error ? "csv-json-error" : undefined} value={input} onChange={e => { setInput(e.target.value); setNotice(""); }} rows={12} className="mt-2 block min-w-0 w-full max-w-full rounded-lg border border-gray-300 bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" /></label><label className="min-w-0">{t("csvJson.output")}<textarea aria-label={t("csvJson.output")} readOnly value={result.json} rows={12} className="mt-2 block min-w-0 w-full max-w-full rounded-lg border border-gray-300 bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" /></label></div>{result.error && <p id="csv-json-error" role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">{result.error}</p>}<div className="mt-4 flex flex-wrap gap-3"><button type="button" disabled={!!result.error} onClick={copy} className="min-h-11 rounded-lg bg-blue-600 px-4 py-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 disabled:opacity-50 dark:focus-visible:ring-offset-gray-900">Copy JSON</button><button type="button" disabled={!!result.error} onClick={() => { try { download(result.json, "converted.json"); setNotice("Download started."); } catch { setNotice("Download failed."); } }} className="min-h-11 rounded-lg border border-gray-300 px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 disabled:opacity-50 dark:border-gray-700 dark:focus-visible:ring-offset-gray-900">Download JSON</button></div>{notice && <p role="status" className="mt-3 text-sm">{notice}</p>}</section><div className="mt-10"><RelatedTools currentPath="/csv-to-json" /></div></main>;
}
