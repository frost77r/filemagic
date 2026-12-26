"use client";
import { useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

const sample = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.";
const MIN_PARAGRAPHS = 1;
const MAX_PARAGRAPHS = 20;

function normalizeParagraphCount(value: string) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return MIN_PARAGRAPHS;
  return Math.max(MIN_PARAGRAPHS, Math.min(MAX_PARAGRAPHS, Math.trunc(parsed)));
}

export default function LoremIpsumGenerator() {
  const { t } = useI18n();
  const [count, setCount] = useState("3");
  const [text, setText] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  function generate() {
    if (!/^\d+$/.test(count) || !Number.isSafeInteger(Number(count)) || Number(count) < MIN_PARAGRAPHS || Number(count) > MAX_PARAGRAPHS) {
      setText("");
      setNotice("");
      setError(`Enter a whole number from ${MIN_PARAGRAPHS} to ${MAX_PARAGRAPHS}.`);
      return;
    }
    const safeCount = Number(count);
    setError("");
    const words = sample.split(" ");
    setText(Array.from({ length: safeCount }, (_, i) => {
      const shift = (i * 7) % words.length;
      return words.slice(shift).concat(words.slice(0, shift)).join(" ");
    }).join("\n\n"));
    setNotice("");
  }

  async function copy() {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setNotice("Copied to clipboard.");
    } catch {
      setNotice("Clipboard unavailable. Select and copy the result manually.");
    }
  }

  const rows = Math.min(20, Math.max(4, normalizeParagraphCount(count) * 4));

  return <main className="container mx-auto max-w-4xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t("lorem.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("lorem.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="rounded-2xl border bg-white p-5 dark:bg-gray-900"><label className="font-medium">{t("lorem.paragraphs")}<input type="number" min={MIN_PARAGRAPHS} max={MAX_PARAGRAPHS} step="1" inputMode="numeric" value={count} onChange={e => { setCount(e.target.value); setText(""); setNotice(""); setError(""); }} className="mt-2 block min-h-11 w-full rounded-lg border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 dark:bg-gray-800" /><span className="mt-1 block text-sm text-gray-500 dark:text-gray-400">Choose {MIN_PARAGRAPHS}–{MAX_PARAGRAPHS} paragraphs.</span></label><div className="mt-4 flex flex-wrap gap-2"><button type="button" onClick={generate} className="min-h-11 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2">{t("lorem.generate")}</button><button type="button" onClick={() => { void copy(); }} disabled={!text} className="min-h-11 rounded-lg border px-5 py-3 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 disabled:opacity-50">Copy</button><button type="button" onClick={() => { setText(""); setNotice(""); setError(""); }} disabled={!text} className="min-h-11 rounded-lg border px-5 py-3 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 disabled:opacity-50">Clear</button></div>{error&&<p role="alert" className="mt-3 text-red-600 dark:text-red-400">{error}</p>}{text&&<label className="mt-5 block min-w-0 font-medium">{t("lorem.result")}<textarea readOnly value={text} rows={rows} className="mt-2 block min-w-0 w-full break-words rounded-lg border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 dark:bg-gray-800" /></label>}{notice&&<p role="status" aria-live="polite" className="mt-3">{notice}</p>}</section><div className="mt-10"><RelatedTools currentPath="/lorem-ipsum-generator" /></div></main>;
}

export {};
