"use client";

import { useRef, useState } from "react";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
import { formatJson, tomlToJson } from "./codec";

const sample = 'title = "FileMagic"\n[server]\nport = 8080\nenabled = true';

function downloadJson(text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "application/json;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "converted.json";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function TomlToJson() {
  const [input, setInput] = useState(sample);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const copyRequest = useRef(0);
  const invalidate = () => { copyRequest.current++; setOutput(""); setError(""); setNotice(""); };
  const convert = () => {
    copyRequest.current++;
    setOutput("");
    setError("");
    setNotice("");
    try { setOutput(formatJson(tomlToJson(input))); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to parse TOML."); }
  };
  const copy = async () => {
    if (!output) return;
    const request = ++copyRequest.current;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(output);
      if (request === copyRequest.current) setNotice("Copied to clipboard.");
    } catch {
      if (request === copyRequest.current) setNotice("Copy was not available in this browser.");
    }
  };
  const download = () => {
    if (!output) return;
    copyRequest.current++;
    try { downloadJson(output); setNotice("Download started."); }
    catch { setNotice("Download failed."); }
  };

  return <main className="container mx-auto max-w-5xl px-4 py-12">
    <header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">TOML to JSON Converter</h1><p className="text-gray-600 dark:text-gray-400">Parse common TOML configuration syntax locally in your browser.</p><PrivacyBadge localProcessing /></header>
    <section className="rounded-2xl border bg-white p-5 dark:bg-gray-900">
      <div className="grid min-w-0 gap-4 md:grid-cols-2"><label className="min-w-0 font-medium">TOML input<textarea aria-label="TOML input" value={input} onChange={e => { setInput(e.target.value); invalidate(); }} rows={16} spellCheck={false} className="mt-2 block min-h-11 min-w-0 max-w-full w-full rounded-lg border bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900" /></label><label className="min-w-0 font-medium">JSON output<textarea aria-label="JSON output" readOnly value={output} rows={16} className="mt-2 block min-h-11 min-w-0 max-w-full w-full rounded-lg border bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900" /></label></div>
      {error && <p role="alert" className="mt-3 text-red-600 dark:text-red-400">{error}</p>}{notice && <p className="mt-3 text-green-700 dark:text-green-300" role="status" aria-live="polite">{notice}</p>}
      <div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={convert} className="min-h-11 rounded-lg bg-primary-600 px-5 py-2 font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900">Convert</button><button type="button" onClick={copy} disabled={!output} className="min-h-11 rounded-lg border px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 disabled:opacity-50">Copy output</button><button type="button" onClick={download} disabled={!output} className="min-h-11 rounded-lg border px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 disabled:opacity-50">Download JSON</button><button type="button" onClick={() => { setInput(""); invalidate(); }} className="min-h-11 rounded-lg border px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900">Clear</button></div>
      <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">Supports common TOML values, tables, arrays, inline tables, comments and quoted keys. Date and time values are emitted as readable strings; unsupported syntax is rejected. Variables and includes are not executed.</p>
    </section>
    <div className="mt-10"><RelatedTools currentPath="/toml-to-json" /></div>
  </main>;
}
