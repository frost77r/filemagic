"use client";

import { useState } from "react";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

type Fields = {
  title: string;
  description: string;
  canonical: string;
  theme: string;
  robots: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
};

const example: Fields = {
  title: "FileMagic Tools",
  description: "Useful browser-based utilities for everyday files and text.",
  canonical: "https://filemagic.eu.cc/",
  theme: "#7c3aed",
  robots: "index,follow",
  ogTitle: "FileMagic Tools",
  ogDescription: "Fast, private tools in your browser.",
  ogImage: "https://filemagic.eu.cc/og-image.png",
  twitterTitle: "",
  twitterDescription: "",
  twitterImage: "",
};

const robotOptions = ["index,follow", "index,nofollow", "noindex,follow", "noindex,nofollow"] as const;

function escapeAttribute(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/\"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function safeUrl(value: string, label: string): string {
  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error(`${label} must be a valid absolute http(s) URL.`);
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(`${label} must use http or https.`);
  }
  return parsed.toString();
}

function generateMeta(fields: Fields): string {
  const title = fields.title.trim();
  const description = fields.description.trim();
  if (!title) throw new Error("Page title is required.");
  if (!description) throw new Error("Description is required.");
  if (!(robotOptions as readonly string[]).includes(fields.robots)) throw new Error("Choose a valid robots directive.");

  const lines = [
    `<title>${escapeAttribute(title)}</title>`,
    `<meta name="description" content="${escapeAttribute(description)}">`,
  ];
  if (fields.canonical.trim()) {
    lines.push(`<link rel="canonical" href="${escapeAttribute(safeUrl(fields.canonical.trim(), "Canonical URL"))}">`);
  }
  if (fields.robots !== "index,follow") {
    lines.push(`<meta name="robots" content="${fields.robots}">`);
  }
  if (fields.theme.trim()) {
    const theme = fields.theme.trim();
    if (!/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(theme)) {
      throw new Error("Theme color must be a #RGB or #RRGGBB hex color.");
    }
    lines.push(`<meta name="theme-color" content="${theme.toLowerCase()}">`);
  }

  const ogTitle = fields.ogTitle.trim();
  const ogDescription = fields.ogDescription.trim();
  const ogImage = fields.ogImage.trim();
  if (ogTitle || ogDescription || ogImage) {
    if (ogTitle) lines.push(`<meta property="og:title" content="${escapeAttribute(ogTitle)}">`);
    if (ogDescription) lines.push(`<meta property="og:description" content="${escapeAttribute(ogDescription)}">`);
    if (ogImage) lines.push(`<meta property="og:image" content="${escapeAttribute(safeUrl(ogImage, "Open Graph image URL"))}">`);
  }

  const twitterTitle = fields.twitterTitle.trim();
  const twitterDescription = fields.twitterDescription.trim();
  const twitterImage = fields.twitterImage.trim();
  if (twitterTitle || twitterDescription || twitterImage) {
    lines.push(`<meta name="twitter:card" content="${twitterImage ? "summary_large_image" : "summary"}">`);
    if (twitterTitle) lines.push(`<meta name="twitter:title" content="${escapeAttribute(twitterTitle)}">`);
    if (twitterDescription) lines.push(`<meta name="twitter:description" content="${escapeAttribute(twitterDescription)}">`);
    if (twitterImage) lines.push(`<meta name="twitter:image" content="${escapeAttribute(safeUrl(twitterImage, "Twitter image URL"))}">`);
  }
  return lines.join("\n");
}

export default function MetaTagGenerator() {
  const [fields, setFields] = useState<Fields>(example);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  function update(key: keyof Fields, value: string) {
    setFields(current => ({ ...current, [key]: value }));
    setOutput("");
    setError("");
    setStatus("");
  }
  function generate() {
    try {
      setOutput(generateMeta(fields));
      setError("");
      setStatus("");
    } catch (cause) {
      setOutput("");
      setError(cause instanceof Error ? cause.message : "Could not generate tags.");
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(output);
      setStatus("Copied HTML tags to clipboard.");
    } catch {
      setStatus("Clipboard is unavailable; select and copy the generated HTML manually.");
    }
  }
  function clear() {
    setFields({ title: "", description: "", canonical: "", theme: "", robots: "index,follow", ogTitle: "", ogDescription: "", ogImage: "", twitterTitle: "", twitterDescription: "", twitterImage: "" });
    setOutput("");
    setError("");
    setStatus("");
  }

  const textField = (key: keyof Fields, label: string, multiline = false) => (
    <label key={key} className="block min-w-0">{label}
      {multiline ? <textarea rows={3} value={fields[key]} onChange={event => update(key, event.target.value)} className="mt-2 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" /> : <input value={fields[key]} onChange={event => update(key, event.target.value)} className="mt-2 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" />}
    </label>
  );

  return <main className="container mx-auto max-w-4xl min-w-0 px-4 py-12">
    <header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">Meta Tag Generator</h1><p className="text-gray-600 dark:text-gray-400">Create a copyable HTML head snippet. Nothing is inserted into a page or sent to a server.</p><PrivacyBadge localProcessing /></header>
    <section className="space-y-6 rounded-2xl border bg-white p-6 dark:bg-gray-900">
      <div className="grid gap-4 sm:grid-cols-2">
        {textField("title", "Page title (required)")}
        {textField("description", "Description (required)", true)}
        {textField("canonical", "Canonical URL (optional)")}
        {textField("theme", "Theme color (#RGB or #RRGGBB)")}
      </div>
      <label className="block min-w-0">Robots directive<select value={fields.robots} onChange={event => update("robots", event.target.value)} className="mt-2 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900">{robotOptions.map(option => <option key={option}>{option}</option>)}</select></label>
      <fieldset className="space-y-4 rounded-xl border p-4"><legend className="px-2 font-semibold">Open Graph (optional)</legend><div className="grid gap-4 sm:grid-cols-2">{textField("ogTitle", "Share title")}{textField("ogDescription", "Share description", true)}{textField("ogImage", "Share image URL")}</div></fieldset>
      <fieldset className="space-y-4 rounded-xl border p-4"><legend className="px-2 font-semibold">Twitter/X card (optional)</legend><div className="grid gap-4 sm:grid-cols-2">{textField("twitterTitle", "Card title")}{textField("twitterDescription", "Card description", true)}{textField("twitterImage", "Card image URL")}</div></fieldset>
      <div className="flex flex-wrap gap-3"><button type="button" onClick={generate} className="min-h-11 rounded-full bg-violet-600 px-5 py-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900">Generate tags</button><button type="button" onClick={clear} className="min-h-11 rounded-full border px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900">Clear</button><button type="button" onClick={() => { setFields(example); setOutput(""); setError(""); setStatus(""); }} className="min-h-11 rounded-full border px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900">Restore example</button></div>
      {error && <p role="alert" className="text-red-600 dark:text-red-400">{error}</p>}
      {output && <div className="min-w-0"><label htmlFor="meta-output" className="block font-medium">Generated HTML</label><textarea id="meta-output" readOnly value={output} rows={Math.min(20, Math.max(5, output.split("\n").length))} className="mt-2 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-gray-800 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900" /><button type="button" onClick={() => void copy()} className="mt-3 min-h-11 text-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:text-violet-300 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900">Copy HTML</button></div>}
      {status && <p role="status" aria-live="polite" className="text-sm text-violet-600 dark:text-violet-300">{status}</p>}
      <p className="text-sm text-gray-600 dark:text-gray-400">URLs are syntax-checked only; this tool never visits them. Charset and viewport tags are normally managed by your site template. Social previews and search-engine behavior are controlled by the destination platforms.</p>
    </section>
    <div className="mt-10"><RelatedTools currentPath="/meta-tag-generator" /></div>
  </main>;
}
export {};
