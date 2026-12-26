"use client";
import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

const MAX_INPUT = 200_000;
const MAX_NODES = 10_000;
const MAX_DEPTH = 100;

function inspectJson(value: unknown, depth = 0, state = { nodes: 0 }): void {
  state.nodes += 1;
  if (depth > MAX_DEPTH || state.nodes > MAX_NODES) throw new Error("JSON is too deep or contains too many values.");
  if (value !== null && typeof value === "object") {
    for (const child of Object.values(value)) inspectJson(child, depth + 1, state);
  }
}

function rejectRoundedNumbers(source: string): void {
  let inString = false;
  let escaped = false;
  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') inString = false;
      continue;
    }
    if (char === '"') { inString = true; continue; }
    if (char !== "-" && (char < "0" || char > "9")) continue;
    const token = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/.exec(source.slice(index))?.[0];
    if (!token) continue;
    const parsed = Number(token);
    if (!Number.isFinite(parsed) || Object.is(parsed, -0)) throw new Error("JSON number cannot be represented precisely.");
    const canonical = (text: string) => {
      const match = /^(-?)(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(text);
      if (!match) return null;
      const fraction = match[3] || "";
      let digits = `${match[2]}${fraction}`.replace(/^0+/, "") || "0";
      if (digits === "0") return `${match[1]}0e0`;
      let exponent = Number(match[4] || 0) - fraction.length;
      while (digits.length > 1 && digits.endsWith("0")) { digits = digits.slice(0, -1); exponent += 1; }
      return `${match[1]}${digits}e${exponent}`;
    };
    if (canonical(token) !== canonical(String(parsed))) throw new Error("JSON number cannot be represented precisely.");
    index += token.length - 1;
  }
}
function csvCell(value: unknown): string {
  const text = value == null ? "" : typeof value === "object" ? JSON.stringify(value) : String(value);
  // Prevent spreadsheet applications from treating untrusted cells as formulas.
  // Keep ordinary negative numeric values numeric; a leading minus on other text is risky.
  const formulaLike = /^[\u0000-\u0020]*(?:[=+@]|-(?!\d+(?:\.\d+)?(?:[eE][+-]?\d+)?$))/.test(text);
  const safeText = formulaLike ? `'${text}` : text;
  return /[",\r\n]/.test(safeText) ? `"${safeText.replace(/"/g, '""')}"` : safeText;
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
  if (input.length > MAX_INPUT) throw new Error("Input is too large.");
  rejectRoundedNumbers(input);
  const data: unknown = JSON.parse(input);
  inspectJson(data);
  if (!Array.isArray(data) || !data.every(row => row !== null && typeof row === "object" && !Array.isArray(row))) throw new Error("Expected an array of objects.");
  const rows = data as Record<string, unknown>[];
  if (!rows.length) return "";
  const columns = topLevelKeysInSource(input);
  if (!columns.length) return "";
  return [columns.map(csvCell).join(","), ...rows.map(row => columns.map(key => csvCell(Object.prototype.hasOwnProperty.call(row, key) ? row[key] : undefined)).join(","))].join("\r\n");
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
  const result = useMemo(() => {
    try { return { csv: input.trim() ? convert(input) : "", error: "" }; }
    catch (error) {
      const message = error instanceof Error ? error.message : "";
      return { csv: "", error: input.trim() ? message === "Input is too large." ? "Input is limited to 200,000 characters." : message === "JSON is too deep or contains too many values." ? message : t("jsonCsv.invalid") : "" };
    }
  }, [input, t]);
  async function copy() { try { await navigator.clipboard.writeText(result.csv); setNotice("Copied."); } catch { setNotice("Copy failed. Check clipboard permissions."); } }
  return <main className="container mx-auto max-w-4xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t("jsonCsv.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("jsonCsv.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="rounded-2xl border bg-white p-5 dark:bg-gray-900"><div className="grid gap-4 md:grid-cols-2"><label>{t("jsonCsv.input")}<textarea aria-label={t("jsonCsv.input")} value={input} onChange={e => { setInput(e.target.value); setNotice(""); }} rows={12} className="mt-2 block w-full rounded-lg border bg-gray-50 p-3 font-mono dark:bg-gray-800" /></label><label>{t("jsonCsv.output")}<textarea aria-label={t("jsonCsv.output")} readOnly value={result.csv} rows={12} className="mt-2 block w-full rounded-lg border bg-gray-50 p-3 font-mono dark:bg-gray-800" /></label></div>{result.error && <p role="alert" className="mt-3 text-sm text-red-600">{result.error}</p>}<div className="mt-4 flex flex-wrap gap-3"><button type="button" disabled={!result.csv} onClick={copy} className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50">Copy CSV</button><button type="button" disabled={!result.csv} onClick={() => { try { download(result.csv, "converted.csv"); setNotice("Download started."); } catch { setNotice("Download failed."); } }} className="rounded-lg border px-4 py-2 disabled:opacity-50">Download CSV</button></div>{notice && <p role="status" className="mt-3 text-sm">{notice}</p>}</section><div className="mt-10"><RelatedTools currentPath="/json-to-csv" /></div></main>;
}
