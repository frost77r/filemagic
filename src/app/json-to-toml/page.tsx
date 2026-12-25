"use client";

import { useState } from "react";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
import { jsonToToml } from "./codec";

const sample = '{\n  "name": "FileMagic",\n  "enabled": true,\n  "server": { "port": 8080 }\n}';

export default function JsonToToml() {
  const [input, setInput] = useState(sample);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const invalidate = () => { setOutput(""); setError(""); setNotice(""); };
  const convert = () => { setOutput(""); setError(""); setNotice(""); try { setOutput(jsonToToml(input)); } catch (e) { setOutput(""); setError(e instanceof Error ? e.message : "Unable to convert input."); } };
  const copy = async () => { if (!output) return; try { await navigator.clipboard.writeText(output); setNotice("Copied to clipboard."); } catch { setNotice("Copy was not available in this browser."); } };
  return <main className="container mx-auto max-w-5xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">JSON to TOML Converter</h1><p className="text-gray-600 dark:text-gray-400">Convert JSON objects to readable TOML locally in your browser.</p><PrivacyBadge localProcessing /></header><section className="rounded-2xl border bg-white p-5 dark:bg-gray-900"><div className="grid min-w-0 gap-4 md:grid-cols-2"><label className="min-w-0 font-medium">JSON input<textarea aria-label="JSON input" aria-invalid={Boolean(error)} aria-describedby={error ? "json-to-toml-error" : undefined} value={input} onChange={e => { setInput(e.target.value); invalidate(); }} rows={16} spellCheck={false} className="mt-2 block min-w-0 w-full max-w-full rounded-lg border bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-gray-800" /></label><label className="min-w-0 font-medium">TOML output<textarea aria-label="TOML output" readOnly value={output} rows={16} className="mt-2 block min-w-0 w-full max-w-full rounded-lg border bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-gray-800" /></label></div>{error && <p id="json-to-toml-error" role="alert" className="mt-3 text-red-600 dark:text-red-400">{error}</p>}{notice && <p className="mt-3 text-green-700 dark:text-green-300" role="status" aria-live="polite">{notice}</p>}<div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={convert} className="min-h-11 rounded-lg bg-primary-600 px-5 py-2 font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2">Convert</button><button type="button" onClick={copy} disabled={!output} className="min-h-11 rounded-lg border px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 disabled:opacity-50 dark:border-gray-700">Copy output</button><button type="button" onClick={() => { setInput(""); setOutput(""); setError(""); setNotice(""); }} className="min-h-11 rounded-lg border px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:border-gray-700">Clear</button></div><p className="mt-4 text-sm text-gray-500 dark:text-gray-400">JSON objects become TOML tables. TOML has no native null, so null values are rejected.</p></section><div className="mt-10"><RelatedTools currentPath="/json-to-toml" /></div></main>;
}
