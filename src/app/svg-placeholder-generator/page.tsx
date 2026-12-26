"use client";

import { useState } from "react";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

const MAX_TEXT_LENGTH = 200;

export type SvgFields = { width: string; height: string; background: string; foreground: string; text: string };

function generatePlaceholderSvg(fields: SvgFields): string {
  const dimension = (value: string, label: string) => {
    if (!/^\d+$/.test(value)) throw new Error(`${label} must be a whole number from 1 to 4096.`);
    const number = Number(value);
    if (!Number.isSafeInteger(number) || number < 1 || number > 4096) throw new Error(`${label} must be a whole number from 1 to 4096.`);
    return number;
  };
  const width = dimension(fields.width, "Width");
  const height = dimension(fields.height, "Height");
  const color = (value: string, label: string) => {
    if (!/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(value)) throw new Error(`${label} must be a #RGB or #RRGGBB hex color.`);
    return value.toLowerCase();
  };
  const xml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;").replace(/'/g, "&apos;");
  if ([...fields.text].some(character => {
    const codePoint = character.codePointAt(0)!;
    return !(codePoint === 0x09 || codePoint === 0x0a || codePoint === 0x0d ||
      (codePoint >= 0x20 && codePoint <= 0xd7ff) ||
      (codePoint >= 0xe000 && codePoint <= 0xfffd) ||
      (codePoint >= 0x10000 && codePoint <= 0x10ffff) && (codePoint & 0xffff) < 0xfffe);
  })) throw new Error("Placeholder text contains characters that are not allowed in XML.");
  if (Array.from(fields.text).length > MAX_TEXT_LENGTH) throw new Error(`Placeholder text must be ${MAX_TEXT_LENGTH} characters or fewer.`);
  const trimmedText = fields.text.trim();
  const text = Array.from(trimmedText).slice(0, MAX_TEXT_LENGTH).join("") || `${width} × ${height}`;
  const fontSize = Math.max(12, Math.min(32, Math.floor(Math.min(width, height) / 8)));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">\n  <rect width="100%" height="100%" fill="${color(fields.background, "Background color")}"/>\n  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="${color(fields.foreground, "Text color")}" font-family="sans-serif" font-size="${fontSize}">${xml(text)}</text>\n</svg>`;
}

const defaults: SvgFields = { width: "640", height: "360", background: "#e5e7eb", foreground: "#374151", text: "640 × 360" };
export default function SvgPlaceholderGenerator() {
  const [fields, setFields] = useState<SvgFields>(defaults);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  function update(key: keyof SvgFields, value: string) { setFields(current => ({ ...current, [key]: value })); setOutput(""); setError(""); setStatus(""); }
  const errorField: keyof SvgFields | null = error.startsWith("Width") ? "width" : error.startsWith("Height") ? "height" : error.startsWith("Background color") ? "background" : error.startsWith("Text color") ? "foreground" : error.startsWith("Placeholder text") ? "text" : null;
  function generate() {
    try { setOutput(generatePlaceholderSvg(fields)); setError(""); setStatus(""); }
    catch (cause) { setOutput(""); setError(cause instanceof Error ? cause.message : "Could not generate SVG."); }
  }
  async function copy() {
    try { await navigator.clipboard.writeText(output); setStatus("Copied SVG source to clipboard."); }
    catch { setStatus("Clipboard is unavailable; select and copy the source manually."); }
  }
  function download() {
    let url = "";
    try {
      url = URL.createObjectURL(new Blob([output], { type: "image/svg+xml;charset=utf-8" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = "placeholder.svg";
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus("SVG download started.");
    } catch {
      if (url) URL.revokeObjectURL(url);
      setStatus("SVG download is unavailable in this browser context; copy the source instead.");
    }
  }
  return <main className="container mx-auto max-w-3xl px-4 py-12">
    <header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">SVG Placeholder Generator</h1><p className="text-gray-600 dark:text-gray-400">Create a self-contained SVG placeholder locally in your browser. Text is trimmed and limited to 200 characters.</p><PrivacyBadge localProcessing /></header>
    <section className="space-y-5 rounded-2xl border bg-white p-6 dark:bg-gray-900">
      <div className="grid gap-4 sm:grid-cols-2">
        {([ ["width", "Width (1–4096 pixels)"], ["height", "Height (1–4096 pixels)"], ["background", "Background color (#RGB or #RRGGBB)"], ["foreground", "Text color (#RGB or #RRGGBB)"], ["text", "Placeholder text (maximum 200 characters)"] ] as const).map(([key, label]) => <label key={key} className="block">{label}<input maxLength={key === "text" ? MAX_TEXT_LENGTH : undefined} id={`svg-placeholder-${key}`} aria-invalid={errorField === key} aria-describedby={errorField === key ? "svg-placeholder-error" : undefined} value={fields[key]} onChange={event => update(key, event.target.value)} className="mt-2 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800" /></label>)}
      </div>
      <div className="flex flex-wrap gap-3"><button type="button" onClick={generate} className="min-h-11 rounded-full bg-violet-600 px-5 py-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2">Generate SVG</button><button type="button" onClick={() => { setFields(defaults); setOutput(""); setError(""); setStatus(""); }} className="min-h-11 rounded-full border px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2">Restore example</button></div>
      {error && <p id="svg-placeholder-error" role="alert" className="text-red-600 dark:text-red-400">{error}</p>}
      {output && <><div className="overflow-auto rounded border bg-gray-100 p-4 dark:bg-gray-800"><img src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(output)}`} alt="Generated SVG placeholder preview" className="mx-auto max-h-[60vh] max-w-full object-contain" /></div><label className="block">Generated SVG source<textarea readOnly value={output} rows={10} className="mt-2 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800" /></label><div className="flex flex-wrap gap-4"><button type="button" onClick={() => void copy()} className="min-h-11 rounded-sm px-2 text-violet-700 dark:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2">Copy SVG</button><button type="button" onClick={download} className="min-h-11 rounded-sm px-2 text-violet-700 dark:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2">Download SVG</button></div></>}
      {status && <p role="status" aria-live="polite" className="text-sm text-violet-600 dark:text-violet-300">{status}</p>}
      <p className="text-sm text-gray-600 dark:text-gray-400">The preview, copied source, and downloaded file use the same generated SVG. This is SVG markup, not a raster image; rendering and fonts can vary. Text is single-line and truncated to 200 characters.</p>
    </section><div className="mt-10"><RelatedTools currentPath="/svg-placeholder-generator" /></div>
  </main>;
}
export {};
