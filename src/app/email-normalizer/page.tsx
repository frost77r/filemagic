"use client";

import { useEffect, useRef, useState } from "react";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

const MAX_EMAIL_INPUT_LENGTH = 128_000;
export type EmailResult = { line: number; original: string; normalized?: string; error?: string; ignored?: boolean };
function normalizeEmails(input: string, deduplicate: boolean, trimWhitespace = true, ignoreBlankLines = true): EmailResult[] {
  if (input.length > MAX_EMAIL_INPUT_LENGTH) throw new Error(`Input is limited to ${MAX_EMAIL_INPUT_LENGTH.toLocaleString()} characters.`);
  const lines = input.split(/\r\n|\n|\r/);
  if (lines.at(-1) === "" && /(?:\r\n|\n|\r)$/.test(input)) lines.pop();
  if (lines.length > 500) throw new Error("Enter no more than 500 lines.");
  const seen = new Set<string>();
  return lines.map((raw, index) => {
    const value = trimWhitespace ? raw.trim() : raw;
    if (/[\u0000-\u001f\u007f]/.test(value)) return { line: index + 1, original: raw, error: "Control characters are not supported." };
    if (!value) {
      return ignoreBlankLines
        ? { line: index + 1, original: raw, ignored: true }
        : { line: index + 1, original: raw, error: "Blank lines are not allowed when blank-line ignoring is disabled." };
    }
    const at = value.indexOf("@");
    if (at < 1 || at !== value.lastIndexOf("@") || at === value.length - 1) return { line: index + 1, original: raw, error: "Use one address with a non-empty local part and domain." };
    const local = value.slice(0, at), domain = value.slice(at + 1);
    if (local.length > 64 || value.length > 254 || !/^[A-Za-z0-9!#$%&'*+\-/=?^_`{|}~.]+$/.test(local) || local.startsWith(".") || local.endsWith(".") || local.includes("..")) return { line: index + 1, original: raw, error: "Local part is outside the supported simple ASCII format." };
    if (domain.length > 253 || !/^(?=.{1,253}$)(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)(?:\.(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?))*$/.test(domain)) return { line: index + 1, original: raw, error: "Domain is outside the supported ASCII hostname format." };
    const normalized = `${local}@${domain.toLowerCase()}`;
    if (deduplicate && seen.has(normalized)) return { line: index + 1, original: raw, normalized, error: "Duplicate omitted." };
    seen.add(normalized); return { line: index + 1, original: raw, normalized };
  });
}
const EMAIL_EXAMPLE = " Alice@Example.com \nBob@example.org\nalice@example.com";

export default function EmailNormalizer() {
  const [input, setInput] = useState(EMAIL_EXAMPLE), [deduplicate, setDeduplicate] = useState(true), [trimWhitespace, setTrimWhitespace] = useState(true), [ignoreBlankLines, setIgnoreBlankLines] = useState(true), [results, setResults] = useState<EmailResult[]>([]), [error, setError] = useState(""), [status, setStatus] = useState("");
  const copyRequest = useRef(0);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  function invalidate() {
    copyRequest.current++;
    if (copyTimer.current !== null) { clearTimeout(copyTimer.current); copyTimer.current = null; }
    setResults([]); setError(""); setStatus("");
  }
  useEffect(() => () => { if (copyTimer.current !== null) clearTimeout(copyTimer.current); }, []);
  function updateInput(value: string) { setInput(value); invalidate(); }
  function updateOption(setter: (value: boolean) => void, value: boolean) { setter(value); invalidate(); }
  function run() { invalidate(); try { setResults(normalizeEmails(input, deduplicate, trimWhitespace, ignoreBlankLines)); setError(""); } catch (e) { setResults([]); setError(e instanceof Error ? e.message : "Could not normalize addresses."); } }
  const duplicateCount = results.filter(r => r.error === "Duplicate omitted.").length; const invalidCount = results.filter(r => r.error && r.error !== "Duplicate omitted.").length; const ignoredCount = results.filter(r => r.ignored).length;
  const addresses = results.filter(r => r.normalized && r.error !== "Duplicate omitted.").map(r => r.normalized!);
  async function copy() {
    const request = ++copyRequest.current;
    if (copyTimer.current !== null) { clearTimeout(copyTimer.current); copyTimer.current = null; }
    setStatus("");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(addresses.join("\n"));
      if (request !== copyRequest.current) return;
      setStatus("Copied normalized addresses.");
      copyTimer.current = setTimeout(() => {
        if (request === copyRequest.current) {
          setStatus("");
          copyTimer.current = null;
        }
      }, 2000);
    } catch {
      if (request === copyRequest.current) setStatus("Clipboard unavailable; select and copy manually.");
    }
  }
  return <main className="container mx-auto max-w-3xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">Email Normalizer</h1><p className="text-gray-600 dark:text-gray-400">Trim addresses and lowercase domains without changing local-part case.</p><PrivacyBadge localProcessing /></header><section className="space-y-5 rounded-2xl border bg-white p-6 dark:bg-gray-900"><label className="block">Email addresses (one per line)<textarea id="email-normalizer-input" value={input} onChange={e => updateInput(e.target.value)} rows={8} maxLength={MAX_EMAIL_INPUT_LENGTH} className="mt-2 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 dark:bg-gray-800" /><p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{input.length.toLocaleString()} / {MAX_EMAIL_INPUT_LENGTH.toLocaleString()} characters; up to 500 lines.</p></label><div className="space-y-2"><label className="flex min-h-11 items-center gap-2 rounded px-2"><input type="checkbox" checked={trimWhitespace} onChange={e => updateOption(setTrimWhitespace, e.target.checked)} className="accent-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" />Remove leading and trailing whitespace</label><label className="flex min-h-11 items-center gap-2 rounded px-2"><input type="checkbox" checked={ignoreBlankLines} onChange={e => updateOption(setIgnoreBlankLines, e.target.checked)} className="accent-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" />Ignore blank lines</label><label className="flex min-h-11 items-center gap-2 rounded px-2"><input type="checkbox" checked={deduplicate} onChange={e => updateOption(setDeduplicate, e.target.checked)} className="accent-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" />Remove exact normalized duplicates</label></div><div className="flex flex-wrap gap-3"><button type="button" onClick={run} className="min-h-11 rounded-full bg-violet-600 px-5 py-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2">Normalize</button><button type="button" onClick={() => { setInput(""); invalidate(); }} className="min-h-11 rounded-full border px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2">Clear</button><button type="button" onClick={() => { setInput(EMAIL_EXAMPLE); setDeduplicate(true); setTrimWhitespace(true); setIgnoreBlankLines(true); invalidate(); }} className="min-h-11 rounded-full border px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2">Restore example</button></div>{error && <p role="alert" className="text-red-600 dark:text-red-400">{error}</p>}{results.length > 0 && <div><h2 className="font-semibold">Line-by-line results</h2><p className="mt-1 text-sm text-gray-600 dark:text-gray-400" role="status">{addresses.length} normalized; {invalidCount} invalid; {duplicateCount} duplicate{duplicateCount === 1 ? "" : "s"} omitted; {ignoredCount} blank {ignoredCount === 1 ? "line" : "lines"} ignored.</p><ul className="mt-2 space-y-2">{results.map(r => <li key={r.line} className="rounded bg-gray-50 p-3 dark:bg-gray-800"><span className="text-sm text-gray-500 dark:text-gray-400">Line {r.line}: </span><code className="break-all">{r.original || "(blank)"}</code>{r.normalized && <p className="break-all font-mono">→ {r.normalized}</p>}{r.ignored ? <p className="text-sm text-gray-600 dark:text-gray-400">Blank line ignored.</p> : r.error && <p className="text-sm text-amber-700 dark:text-amber-300">{r.error}</p>}</li>)}</ul><label className="mt-4 block">Normalized output<textarea readOnly value={addresses.join("\n")} rows={Math.min(10, Math.max(2, addresses.length))} className="mt-2 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 dark:bg-gray-800" /></label><button type="button" onClick={() => void copy()} disabled={!addresses.length} className="mt-3 min-h-11 rounded-sm px-2 text-violet-700 dark:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 disabled:opacity-50">Copy output</button></div>}{status && <p role="status">{status}</p>}<p className="text-sm text-gray-600 dark:text-gray-400">Supports simple ASCII dot-atom local parts and ASCII hostnames only. This checks syntax, not mailbox existence; no DNS or delivery checks are made. Choose whether to trim whitespace, ignore blank lines, and remove exact normalized duplicates. Blank lines and invalid rows remain visible in the report.</p></section><div className="mt-10"><RelatedTools currentPath="/email-normalizer" /></div></main>;
}
