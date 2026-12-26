"use client";

import { useState } from "react";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

function escapeXml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;").replace(/'/g, "&apos;");
}

function formatXml(input: string, spaces: number): string {
  if (!input.trim()) throw new Error("Enter XML to format.");
  if (input.length > 200000) throw new Error("Input is limited to 200,000 characters.");
  const parsed = new DOMParser().parseFromString(input, "application/xml");
  if (parsed.doctype) throw new Error("DOCTYPE and external entities are not supported.");
  const root = parsed.documentElement;
  if (root.localName === "parsererror" && root.namespaceURI === "http://www.mozilla.org/newlayout/xml/parsererror.xml") {
    throw new Error("Invalid XML: the document could not be parsed.");
  }
  const indent = " ".repeat(spaces);
  const serialize = (node: Node, depth: number): string => {
    const pad = indent.repeat(depth);
    if (node.nodeType === Node.DOCUMENT_NODE) return Array.from(node.childNodes).map(child => serialize(child, depth)).filter(Boolean).join("\n");
    if (node.nodeType === Node.PROCESSING_INSTRUCTION_NODE) return `${pad}<?${node.nodeName}${node.nodeValue ? ` ${node.nodeValue}` : ""}?>`;
    if (node.nodeType === Node.COMMENT_NODE) return `${pad}<!--${node.nodeValue ?? ""}-->`;
    if (node.nodeType === Node.CDATA_SECTION_NODE) return `${pad}<![CDATA[${node.nodeValue ?? ""}]]>`;
    if (node.nodeType !== Node.ELEMENT_NODE) return node.nodeValue?.trim() ? `${pad}${escapeXml(node.nodeValue)}` : "";
    const element = node as Element;
    const attrs = Array.from(element.attributes).map(attribute => ` ${attribute.name}="${escapeXml(attribute.value)}"`).join("");
    const children = Array.from(element.childNodes);
    if (!children.length) return `${pad}<${element.tagName}${attrs} />`;
    const hasMarkup = children.some(child => child.nodeType === Node.ELEMENT_NODE || child.nodeType === Node.COMMENT_NODE || child.nodeType === Node.CDATA_SECTION_NODE || child.nodeType === Node.PROCESSING_INSTRUCTION_NODE);
    const hasText = children.some(child => child.nodeType === Node.TEXT_NODE && (child.nodeValue ?? "").length > 0);
    if (!hasMarkup) return `${pad}<${element.tagName}${attrs}>${children.map(child => child.nodeType === Node.TEXT_NODE ? escapeXml(child.nodeValue ?? "") : child.nodeValue ?? "").join("")}</${element.tagName}>`;
    if (hasText) return `${pad}<${element.tagName}${attrs}>${children.map(child => child.nodeType === Node.TEXT_NODE ? escapeXml(child.nodeValue ?? "") : serialize(child, 0).trim()).join("")}</${element.tagName}>`;
    const rendered = children.map(child => serialize(child, depth + 1)).filter(Boolean).join("\n");
    return `${pad}<${element.tagName}${attrs}>\n${rendered}\n${pad}</${element.tagName}>`;
  };
  const declaration = /^\s*(<\?xml\s+[^?]*\?>)/i.exec(input)?.[1];
  const formatted = serialize(parsed, 0);
  return `${declaration ? `${declaration}\n` : ""}${formatted}\n`;
}

export default function XmlFormatter() {
  const [input, setInput] = useState('<catalog><book id="1"><title>Local XML</title></book></catalog>');
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [spaces, setSpaces] = useState(2);
  const [notice, setNotice] = useState("");
  const invalidate = () => { setOutput(""); setError(""); setNotice(""); };
  const format = () => {
    try { setOutput(formatXml(input, spaces)); setError(""); setNotice(""); }
    catch (e) { setOutput(""); setError(e instanceof Error ? e.message : "Unable to format XML."); }
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(output); setNotice("Copied to clipboard."); }
    catch { setNotice("Copy was not available in this browser."); }
  };
  const download = () => {
    if (!output) return;
    try {
      const url = URL.createObjectURL(new Blob([output], { type: "application/xml;charset=utf-8" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = "formatted.xml";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setNotice("XML downloaded.");
    } catch {
      setNotice("Download was not available in this browser.");
    }
  };

  return <main className="container mx-auto max-w-5xl px-4 py-12">
    <header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">XML Formatter</h1><p className="text-gray-600 dark:text-gray-400">Pretty-print XML safely and locally in your browser.</p><PrivacyBadge localProcessing /></header>
    <section className="rounded-2xl border bg-white p-5 dark:bg-gray-900">
      <label className="font-medium">Indentation<select value={spaces} onChange={e => { setSpaces(Number(e.target.value)); invalidate(); }} className="mt-2 min-h-11 max-w-full rounded-lg border bg-gray-50 p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-gray-800 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900"><option value={2}>2 spaces</option><option value={4}>4 spaces</option></select></label>
      <div className="mt-4 grid min-w-0 gap-4 md:grid-cols-2"><label className="min-w-0 font-medium">XML input <span className="text-xs font-normal text-gray-500 dark:text-gray-400">{input.length.toLocaleString()} / 200,000</span><textarea aria-label="XML input" value={input} maxLength={200000} onChange={e => { setInput(e.target.value); invalidate(); }} rows={16} spellCheck={false} className="mt-2 block min-h-11 min-w-0 w-full max-w-full rounded-lg border bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-gray-800 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900" /></label><label className="min-w-0 font-medium">Formatted XML<textarea aria-label="Formatted XML" readOnly value={output} rows={16} spellCheck={false} className="mt-2 block min-h-11 min-w-0 w-full max-w-full rounded-lg border bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-gray-800 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900" /></label></div>
      {error && <p role="alert" className="mt-3 text-red-600 dark:text-red-400">{error}</p>}{notice && <p className="mt-3 text-green-700 dark:text-green-300" role="status">{notice}</p>}
      <div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={format} className="min-h-11 rounded-lg bg-primary-600 px-5 py-2 font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900">Format XML</button><button type="button" onClick={copy} disabled={!output} className="min-h-11 rounded-lg border px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 disabled:opacity-50">Copy output</button><button type="button" onClick={download} disabled={!output} className="min-h-11 rounded-lg border px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 disabled:opacity-50">Download XML</button><button type="button" onClick={() => { setInput(""); setOutput(""); setError(""); setNotice(""); }} className="min-h-11 rounded-lg border px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900">Clear</button></div>
      <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">The browser XML parser is used locally. DOCTYPE and external entities are rejected. Mixed text content stays on one line to avoid changing its meaning; the XML declaration, comments, CDATA and processing instructions are preserved.</p>
    </section>
    <div className="mt-10"><RelatedTools currentPath="/xml-formatter" /></div>
  </main>;
}
