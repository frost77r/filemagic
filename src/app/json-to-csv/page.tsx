"use client";
import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

function csvCell(value: unknown): string {
  const text = value == null ? "" : typeof value === "object" ? JSON.stringify(value) : String(value);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}
function topLevelKeysInSource(input: string): string[] {
  const keys = new Set<string>();
  let objectDepth = 0;
  let arrayDepth = 0;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === '"') {
      const start = i;
      i++;
      while (i < input.length) {
        if (input[i] === "\\") i += 2;
        else if (input[i++] === '"') break;
      }
      let next = i;
      while (/\\s/.test(input[next] ?? "")) next++;
      if (arrayDepth === 1 && objectDepth === 1 && input[next] === ":") {
        keys.add(JSON.parse(input.slice(start, i)) as string);
      }
      i--;
    } else if (ch === "{") objectDepth++;
    else if (ch === "}") objectDepth--;
    else if (ch === "[") arrayDepth++;
    else if (ch === "]") arrayDepth--;
  }
  return [...keys];
}
function convert(input: string): string {
  const data: unknown = JSON.parse(input);
  if (!Array.isArray(data) || !data.every(row => row !== null && typeof row === "object" && !Array.isArray(row))) throw new Error("Expected an array of objects.");
  const rows = data as Record<string, unknown>[];
  if (!rows.length) return "";
  const columns = topLevelKeysInSource(input);
  if (!columns.length) return "";
  return [columns.map(csvCell).join(","), ...rows.map(row => columns.map(key => csvCell(row[key])).join(","))].join("\r\n");
}
function download(text: string, filename: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" }));
  const anchor = document.createElement("a"); anchor.href = url; anchor.download = filename; anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}
export default function JsonToCsv() {
  const { t } = useI18n();
  const [input, setInput] = useState('[{"name":"Ada","score":42},{"name":"Lin","score":37}]');
  const [notice, setNotice] = useState("");
  const result = useMemo(() => { try { return { csv: input.trim() ? convert(input) : "", error: "" }; } catch { return { csv: "", error: input.trim() ? t("jsonCsv.invalid") : "" }; } }, [input, t]);
  async function copy() { try { await navigator.clipboard.writeText(result.csv); setNotice("Copied."); } catch { setNotice("Copy failed. Check clipboard permissions."); } }
  return <main className="container mx-auto max-w-4xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t("jsonCsv.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("jsonCsv.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="rounded-2xl border bg-white p-5 dark:bg-gray-900"><div className="grid min-w-0 gap-4 md:grid-cols-2"><label className="min-w-0">{t("jsonCsv.input")}<textarea aria-label={t("jsonCsv.input")} aria-invalid={!!result.error} aria-describedby={result.error ? "json-csv-error" : undefined} value={input} onChange={e => { setInput(e.target.value); setNotice(""); }} rows={12} className="mt-2 block min-w-0 w-full max-w-full rounded-lg border bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" /></label><label className="min-w-0">{t("jsonCsv.output")}<textarea aria-label={t("jsonCsv.output")} readOnly value={result.csv} rows={12} className="mt-2 block min-w-0 w-full max-w-full rounded-lg border bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" /></label></div>{result.error && <p id="json-csv-error" role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">{result.error}</p>}<div className="mt-4 flex flex-wrap gap-3"><button type="button" disabled={!result.csv} onClick={copy} className="min-h-11 rounded-lg bg-blue-600 px-4 py-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 disabled:opacity-50 dark:focus-visible:ring-offset-gray-900">Copy CSV</button><button type="button" disabled={!result.csv} onClick={() => { try { download(result.csv, "converted.csv"); setNotice("Download started."); } catch { setNotice("Download failed."); } }} className="min-h-11 rounded-lg border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 disabled:opacity-50 dark:border-gray-700 dark:focus-visible:ring-offset-gray-900">Download CSV</button></div>{notice && <p role="status" className="mt-3 text-sm">{notice}</p>}</section><div className="mt-10"><RelatedTools currentPath="/json-to-csv" /></div></main>;
}
