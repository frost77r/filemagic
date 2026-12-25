"use client";
import { useMemo, useRef, useState } from "react";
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
  const copyRequest = useRef(0);
  const result = useMemo(() => { try { return { csv: input.trim() ? convert(input) : "", error: "" }; } catch { return { csv: "", error: input.trim() ? t("jsonCsv.invalid") : "" }; } }, [input, t]);
  async function copy() { const request = ++copyRequest.current; try { if (!navigator.clipboard) throw new Error("Clipboard unavailable"); await navigator.clipboard.writeText(result.csv); if (request === copyRequest.current) setNotice("Copied."); } catch { if (request === copyRequest.current) setNotice("Copy failed. Check clipboard permissions."); } }
  return <main className="container mx-auto max-w-4xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t("jsonCsv.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("jsonCsv.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="rounded-2xl border bg-white p-5 dark:bg-gray-900"><div className="grid gap-4 md:grid-cols-2"><label>{t("jsonCsv.input")}<textarea aria-label={t("jsonCsv.input")} value={input} onChange={e => { copyRequest.current++; setInput(e.target.value); setNotice(""); }} rows={12} className="mt-2 block w-full rounded-lg border bg-gray-50 p-3 font-mono dark:bg-gray-800" /></label><label>{t("jsonCsv.output")}<textarea aria-label={t("jsonCsv.output")} readOnly value={result.csv} rows={12} className="mt-2 block w-full rounded-lg border bg-gray-50 p-3 font-mono dark:bg-gray-800" /></label></div>{result.error && <p role="alert" className="mt-3 text-sm text-red-600">{result.error}</p>}<div className="mt-4 flex flex-wrap gap-3"><button type="button" disabled={!result.csv} onClick={copy} className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50">Copy CSV</button><button type="button" disabled={!result.csv} onClick={() => { copyRequest.current++; try { download(result.csv, "converted.csv"); setNotice("Download started."); } catch { setNotice("Download failed."); } }} className="rounded-lg border px-4 py-2 disabled:opacity-50">Download CSV</button></div>{notice && <p role="status" className="mt-3 text-sm">{notice}</p>}</section><div className="mt-10"><RelatedTools currentPath="/json-to-csv" /></div></main>;
}
