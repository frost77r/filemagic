"use client";

import { useState } from "react";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

export type SvgFields = { width: string; height: string; background: string; foreground: string; text: string };
export function generatePlaceholderSvg(fields: SvgFields): string {
  const width = Number(fields.width), height = Number(fields.height);
  if (!/^\d+$/.test(fields.width) || !Number.isInteger(width) || width < 1 || width > 4096) throw new Error("Width must be a whole number from 1 to 4096.");
  if (!/^\d+$/.test(fields.height) || !Number.isInteger(height) || height < 1 || height > 4096) throw new Error("Height must be a whole number from 1 to 4096.");
  const color = (value: string, label: string) => { if (!/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(value)) throw new Error(`${label} must be a #RGB or #RRGGBB hex color.`); return value.toLowerCase(); };
  const xml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;").replace(/'/g, "&apos;");
  const text = fields.text.trim().slice(0, 200) || `${width} × ${height}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">\n  <rect width="100%" height="100%" fill="${color(fields.background, "Background color")}"/>\n  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="${color(fields.foreground, "Text color")}" font-family="sans-serif" font-size="${Math.max(12, Math.min(32, Math.floor(Math.min(width, height) / 8)))}">${xml(text)}</text>\n</svg>`;
}
export default function SvgPlaceholderGenerator() {
  const initial: SvgFields = { width: "640", height: "360", background: "#e5e7eb", foreground: "#374151", text: "640 × 360" };
  const [fields, setFields] = useState(initial), [output, setOutput] = useState(""), [error, setError] = useState(""), [status, setStatus] = useState("");
  function generate() { try { setOutput(generatePlaceholderSvg(fields)); setError(""); setStatus(""); } catch (e) { setOutput(""); setError(e instanceof Error ? e.message : "Could not generate SVG."); } }
  async function copy() { try { await navigator.clipboard.writeText(output); setStatus("Copied to clipboard."); } catch { setStatus("Clipboard unavailable; select and copy manually."); } }
  function download() { const url = URL.createObjectURL(new Blob([output], { type: "image/svg+xml;charset=utf-8" })); const link = document.createElement("a"); link.href = url; link.download = "placeholder.svg"; link.click(); URL.revokeObjectURL(url); }
  return <main className="container mx-auto max-w-3xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">SVG Placeholder Generator</h1><p className="text-gray-600 dark:text-gray-400">Create a self-contained SVG placeholder locally. Text is limited to 200 characters.</p><PrivacyBadge localProcessing /></header><section className="space-y-5 rounded-2xl border bg-white p-6 dark:bg-gray-900"><div className="grid gap-4 sm:grid-cols-2">{(["width", "height", "background", "foreground", "text"] as const).map(key => <label key={key} className="block capitalize">{key}<input value={fields[key]} onChange={e => setFields({ ...fields, [key]: e.target.value })} className="mt-2 block w-full rounded border bg-gray-50 p-3 dark:bg-gray-800" /></label>)}</div><div className="flex flex-wrap gap-3"><button onClick={generate} className="rounded-full bg-violet-600 px-5 py-2 text-white">Generate SVG</button><button onClick={() => { setFields(initial); setOutput(""); setError(""); setStatus(""); }} className="rounded-full border px-5 py-2">Reset</button></div>{error && <p role="alert" className="text-red-600">{error}</p>}{output && <><div className="overflow-auto rounded border bg-gray-100 p-4 dark:bg-gray-800"><img src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(output)}`} alt="Generated SVG placeholder preview" className="mx-auto max-w-full" /></div><label className="block">SVG source<textarea readOnly value={output} rows={10} className="mt-2 block w-full rounded border bg-gray-50 p-3 font-mono text-sm dark:bg-gray-800" /></label><button onClick={() => void copy()} className="mr-4 text-violet-600">Copy SVG</button><button onClick={download} className="text-violet-600">Download SVG</button></>}{status && <p role="status">{status}</p>}<p className="text-sm text-gray-600 dark:text-gray-400">This is an SVG resource, not a raster image. Rendering and fonts may vary across platforms.</p></section><div className="mt-10"><RelatedTools currentPath="/svg-placeholder-generator" /></div></main>;
}
