"use client";

import { useRef, useState } from "react";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
import { jsonToXml } from "./codec";

const sample = '{\n  "message": "Hello & welcome",\n  "items": ["one", "two"]\n}';


function downloadXml(text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "application/xml;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "converted.xml";
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function JsonToXml() {
  const [input, setInput] = useState(sample);
  const [root, setRoot] = useState("root");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const copyRequest = useRef(0);

  const invalidRoot = !root.trim() || !/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(root) || /^xml/i.test(root);
  const invalidJson = (() => { try { JSON.parse(input); return false; } catch { return true; } })();
  const invalidate = () => {
    copyRequest.current++;
    setOutput("");
    setError("");
    setNotice("");
  };
  const convert = () => {
    copyRequest.current++;
    setOutput("");
    setError("");
    setNotice("");
    try { setOutput(jsonToXml(input, root)); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to convert input."); }
  };
  const copy = async () => {
    if (!output) return;
    const request = ++copyRequest.current;
    setNotice("");
    try { if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable"); await navigator.clipboard.writeText(output); if (request === copyRequest.current) setNotice("Copied to clipboard."); }
    catch { if (request === copyRequest.current) setNotice("Copy was not available in this browser."); }
  };

  return <main className="container mx-auto max-w-5xl px-4 py-12">
    <header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">JSON to XML Converter</h1><p className="text-gray-600 dark:text-gray-400">Convert JSON into escaped, readable XML locally.</p><PrivacyBadge localProcessing /></header>
    <section className="rounded-2xl border bg-white p-5 dark:bg-gray-900">
      <label className="block font-medium">Root element<input aria-invalid={invalidRoot && !!error} aria-describedby={invalidRoot && error ? "json-to-xml-error" : undefined} value={root} onChange={e => { setRoot(e.target.value); invalidate(); }} className="mt-2 block min-h-11 min-w-0 w-full rounded-lg border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800" /></label>
      <div className="mt-4 grid min-w-0 gap-4 md:grid-cols-2"><label className="min-w-0 font-medium">JSON input<textarea aria-label="JSON input" aria-invalid={invalidJson && !!error} aria-describedby={invalidJson && error ? "json-to-xml-error" : undefined} value={input} onChange={e => { setInput(e.target.value); invalidate(); }} rows={15} spellCheck={false} className="mt-2 block min-h-11 min-w-0 w-full max-w-full rounded-lg border bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800" /></label><label className="min-w-0 font-medium">XML output<textarea aria-label="XML output" readOnly value={output} rows={15} className="mt-2 block min-h-11 min-w-0 w-full max-w-full rounded-lg border bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800" /></label></div>
      {error && <p id="json-to-xml-error" role="alert" className="mt-3 text-red-600 dark:text-red-400">{error}</p>}{notice && <p className="mt-3 text-green-700 dark:text-green-300" role="status">{notice}</p>}
      <div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={convert} className="min-h-11 rounded-lg bg-primary-600 px-5 py-2 font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900">Convert</button><button type="button" onClick={copy} disabled={!output} className="min-h-11 rounded-lg border px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 disabled:opacity-50">Copy output</button><button type="button" onClick={() => { if (!output) return; try { downloadXml(output); setNotice("Download started."); } catch { setNotice("Download failed."); } }} disabled={!output} className="min-h-11 rounded-lg border px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 disabled:opacity-50">Download XML</button><button type="button" onClick={() => { setInput(""); setRoot("root"); invalidate(); }} className="min-h-11 rounded-lg border px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900">Clear</button></div>
      <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">Arrays use a parent element with repeated &lt;item&gt; children. JSON has no XML attributes or namespaces, so this converter does not guess them. Invalid XML 1.0 characters are rejected.</p>
    </section>
    <div className="mt-10"><RelatedTools currentPath="/json-to-xml" /></div>
  </main>;
}
