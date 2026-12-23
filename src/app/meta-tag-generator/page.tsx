"use client";

import { useState } from "react";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

const example = { title: "FileMagic Tools", description: "Useful browser-based utilities for everyday files and text.", canonical: "https://filemagic.eu.cc/", theme: "#7c3aed", image: "https://filemagic.eu.cc/og-image.png", ogTitle: "FileMagic Tools", ogDescription: "Fast, private tools in your browser." };
type Fields = typeof example;

export function escapeAttribute(value: string): string { return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function safeUrl(value: string, label: string): string {
  try { const url = new URL(value); if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error(`${label} must use http or https.`); return url.toString(); }
  catch (cause) { if (cause instanceof Error && cause.message.includes("must use")) throw cause; throw new Error(`${label} must be a valid http(s) URL.`); }
}

export function generateMeta(fields: Fields, robots: string): string {
  const title = fields.title.trim(); const description = fields.description.trim();
  if (!title) throw new Error("Page title is required.");
  if (!description) throw new Error("Description is required.");
  const lines = [`<title>${escapeAttribute(title)}</title>`, `<meta name="description" content="${escapeAttribute(description)}">`];
  if (fields.canonical.trim()) lines.push(`<link rel="canonical" href="${escapeAttribute(safeUrl(fields.canonical.trim(), "Canonical URL"))}">`);
  if (robots !== "index,follow" && ["index,follow", "index,nofollow", "noindex,follow", "noindex,nofollow"].includes(robots)) lines.push(`<meta name="robots" content="${robots}">`);
  if (fields.theme.trim()) { if (!/^#[0-9a-f]{3}(?:[0-9a-f]{3})?$/i.test(fields.theme.trim())) throw new Error("Theme color must be a #RGB or #RRGGBB hex color."); lines.push(`<meta name="theme-color" content="${escapeAttribute(fields.theme.trim().toLowerCase())}">`); }
  const ogTitle = fields.ogTitle.trim() || title; const ogDescription = fields.ogDescription.trim() || description;
  lines.push(`<meta property="og:title" content="${escapeAttribute(ogTitle)}">`, `<meta property="og:description" content="${escapeAttribute(ogDescription)}">`);
  if (fields.image.trim()) lines.push(`<meta property="og:image" content="${escapeAttribute(safeUrl(fields.image.trim(), "Image URL"))}">`);
  return lines.join("\n");
}

export default function MetaTagGenerator() {
  const [fields, setFields] = useState<Fields>(example); const [robots, setRobots] = useState("index,follow"); const [output, setOutput] = useState(""); const [error, setError] = useState(""); const [status, setStatus] = useState("");
  function update(key: keyof Fields, value: string) { setFields(current => ({ ...current, [key]: value })); }
  function generate() { try { setOutput(generateMeta(fields, robots)); setError(""); setStatus(""); } catch (cause) { setOutput(""); setError(cause instanceof Error ? cause.message : "Could not generate tags."); } }
  async function copy() { try { await navigator.clipboard.writeText(output); setStatus("Copied to clipboard."); } catch { setStatus("Clipboard is unavailable; select and copy manually."); } }
  return <main className="container mx-auto max-w-4xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">Meta Tag Generator</h1><p className="text-gray-600 dark:text-gray-400">Create a stable HTML head snippet. Nothing is inserted into a page or sent to a server.</p><PrivacyBadge localProcessing /></header><section className="space-y-5 rounded-2xl border bg-white p-6 dark:bg-gray-900"><div className="grid gap-4 sm:grid-cols-2">{([['title','Page title'],['description','Description'],['canonical','Canonical URL'],['theme','Theme color'],['image','Open Graph image URL'],['ogTitle','Open Graph title'],['ogDescription','Open Graph description']] as const).map(([key,label]) => <label key={key} className="block">{label}{key === 'description' || key === 'ogDescription' ? <textarea rows={3} value={fields[key]} onChange={e => update(key,e.target.value)} className="mt-2 block w-full rounded border bg-gray-50 p-3 dark:bg-gray-800" /> : <input value={fields[key]} onChange={e => update(key,e.target.value)} className="mt-2 block w-full rounded border bg-gray-50 p-3 dark:bg-gray-800" />}</label>)}</div><label className="block">Robots directive<select value={robots} onChange={e=>setRobots(e.target.value)} className="mt-2 block w-full rounded border bg-gray-50 p-3 dark:bg-gray-800"><option>index,follow</option><option>index,nofollow</option><option>noindex,follow</option><option>noindex,nofollow</option></select></label><div className="flex flex-wrap gap-3"><button type="button" onClick={generate} className="rounded-full bg-violet-600 px-5 py-2 text-white">Generate tags</button><button type="button" onClick={()=>{setFields({title:"",description:"",canonical:"",theme:"",image:"",ogTitle:"",ogDescription:""});setOutput("");setError("");setStatus("")}} className="rounded-full border px-5 py-2">Clear</button></div>{error&&<p role="alert" className="text-red-600">{error}</p>}{output&&<div><label className="block font-medium">Generated HTML</label><textarea readOnly value={output} rows={12} className="mt-2 block w-full rounded border bg-gray-50 p-3 font-mono text-sm dark:bg-gray-800"/><button type="button" onClick={()=>void copy()} className="mt-3 text-violet-600">Copy HTML</button></div>}{status&&<p role="status" aria-live="polite" className="text-sm text-violet-600">{status}</p>}<p className="text-sm text-gray-600 dark:text-gray-400">URLs are syntax-checked only; this tool never visits them. Charset and viewport tags are normally managed by your site template.</p></section><div className="mt-10"><RelatedTools currentPath="/meta-tag-generator" /></div></main>;
}
export {};
