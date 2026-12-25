"use client";

import { useRef, useState } from "react";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

type Row = [string, string[], string];

const rows: Row[] = [
  ["text/plain", ["txt", "text", "log"], "Plain text"],
  ["text/html", ["html", "htm"], "HTML document"],
  ["text/css", ["css"], "CSS stylesheet"],
  ["text/csv", ["csv"], "Comma-separated values"],
  ["text/markdown", ["md", "markdown"], "Markdown text"],
  ["text/xml", ["xml"], "XML text document"],
  ["text/javascript", ["js", "mjs", "cjs"], "JavaScript source"],
  ["application/json", ["json", "map"], "JSON data"],
  ["application/ld+json", ["jsonld"], "JSON-LD linked data"],
  ["application/pdf", ["pdf"], "PDF document"],
  ["application/zip", ["zip"], "ZIP archive"],
  ["application/gzip", ["gz"], "Gzip archive"],
  ["application/x-tar", ["tar"], "Tar archive"],
  ["application/vnd.rar", ["rar"], "RAR archive"],
  ["application/octet-stream", ["bin", "exe", "dll"], "Generic binary data"],
  ["application/wasm", ["wasm"], "WebAssembly binary"],
  ["application/vnd.openxmlformats-officedocument.wordprocessingml.document", ["docx"], "Office Open XML Word document"],
  ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", ["xlsx"], "Office Open XML spreadsheet"],
  ["application/vnd.openxmlformats-officedocument.presentationml.presentation", ["pptx"], "Office Open XML presentation"],
  ["application/msword", ["doc"], "Microsoft Word document"],
  ["application/vnd.ms-excel", ["xls"], "Microsoft Excel spreadsheet"],
  ["image/jpeg", ["jpg", "jpeg"], "JPEG image"],
  ["image/png", ["png"], "PNG image"],
  ["image/gif", ["gif"], "GIF image"],
  ["image/svg+xml", ["svg"], "SVG image"],
  ["image/webp", ["webp"], "WebP image"],
  ["image/avif", ["avif"], "AVIF image"],
  ["image/x-icon", ["ico"], "Icon image"],
  ["audio/mpeg", ["mp3"], "MPEG audio"],
  ["audio/wav", ["wav"], "WAVE audio"],
  ["audio/ogg", ["oga", "ogg"], "Ogg audio"],
  ["audio/flac", ["flac"], "FLAC audio"],
  ["video/mp4", ["mp4"], "MP4 video"],
  ["video/webm", ["webm"], "WebM video"],
  ["video/quicktime", ["mov"], "QuickTime video"],
  ["font/woff", ["woff"], "WOFF font"],
  ["font/woff2", ["woff2"], "WOFF2 font"],
  ["font/ttf", ["ttf"], "TrueType font"],
  ["font/otf", ["otf"], "OpenType font"],
];

export default function Page() {
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const copyRequest = useRef(0);
  const term = query.trim().replace(/^\./, "").toLowerCase();
  const isTooLong = query.length > 120;
  const found = isTooLong
    ? []
    : rows.filter(([mime, extensions, description]) =>
        !term ||
        mime.toLowerCase().includes(term) ||
        extensions.some((extension) => extension.toLowerCase() === term) ||
        description.toLowerCase().includes(term),
      );

  function updateQuery(value: string) {
    copyRequest.current += 1;
    setQuery(value);
    setMessage("");
    setError("");
  }

  async function copy(value: string) {
    const request = ++copyRequest.current;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(value);
      if (request === copyRequest.current) {
        setMessage("Copied to clipboard.");
        setError("");
      }
    } catch {
      if (request === copyRequest.current) setError("Clipboard unavailable. Select and copy manually.");
    }
  }

  return (
    <main className="container mx-auto max-w-3xl px-4 py-12">
      <header className="mb-8 text-center">
        <h1 className="mb-3 text-4xl font-extrabold">MIME Type Lookup</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Search selected common MIME types and extensions. Mappings vary and do not verify file contents.
        </p>
        <PrivacyBadge localProcessing />
      </header>
      <section className="space-y-4 rounded-2xl border bg-white p-6 dark:bg-gray-900">
        <label className="block font-medium">
          MIME type, extension, or keyword
          <input
            aria-describedby="mime-help"
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            placeholder="json, .JSON, or application/json"
            className="mt-2 block w-full rounded border bg-gray-50 p-3 dark:bg-gray-800"
          />
        </label>
        <p id="mime-help" className="text-xs text-gray-500">
          Up to 120 characters; extension lookup ignores case and an optional leading dot.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button className="text-violet-600" onClick={() => updateQuery("application/json")}>
            Load example (application/json)
          </button>
          <button className="text-violet-600" onClick={() => updateQuery("")}>Clear</button>
        </div>
        {isTooLong && <p role="alert" className="text-red-600">Search is limited to 120 characters.</p>}
        {found.length ? found.map(([mime, extensions, description]) => (
          <article key={mime} className="rounded-lg border p-3">
            <div className="flex flex-wrap justify-between gap-2">
              <strong className="break-all font-mono">{mime}</strong>
              <button className="text-violet-600" onClick={() => copy(mime)}>Copy MIME type</button>
            </div>
            <p>{description}</p>
            <div className="flex flex-wrap items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
              <span>Extensions:</span>
              {extensions.map((extension) => (
                <button key={extension} className="font-mono text-violet-600" onClick={() => copy(extension)}>
                  .{extension}
                </button>
              ))}
            </div>
            <button
              className="text-sm text-violet-600"
              onClick={() => copy(`${mime} — ${extensions.map((extension) => `.${extension}`).join(", ")} — ${description}`)}
            >
              Copy entry
            </button>
          </article>
        )) : !isTooLong && (
          <p role="status">{term ? "Not in this limited reference; no mapping is inferred." : "No entries are available."}</p>
        )}
        {error && <p role="alert" className="text-red-600">{error}</p>}
        {message && <p role="status" aria-live="polite">{message}</p>}
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Mappings may differ across systems and servers. An extension does not prove actual file content; this tool does not read or sniff files.
        </p>
      </section>
      <div className="mt-10"><RelatedTools currentPath="/mime-type-lookup" /></div>
    </main>
  );
}
