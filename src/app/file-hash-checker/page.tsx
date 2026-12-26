"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

const MAX_BYTES = 100 * 1024 * 1024;
export default function FileHashChecker() {
  const { t } = useI18n();
  const [file, setFile] = useState<File | null>(null);
  const [algorithm, setAlgorithm] = useState<"SHA-256" | "SHA-384" | "SHA-512">("SHA-256");
  const [digest, setDigest] = useState("");
  const [expected, setExpected] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function calculate(nextFile: File | null, nextAlgorithm = algorithm) {
    setFile(nextFile); setDigest(""); setError("");
    if (!nextFile) return;
    if (nextFile.size > MAX_BYTES) { setError(t("hash.tooLarge")); return; }
    if (!globalThis.crypto?.subtle) { setError(t("hash.unsupported")); return; }
    setBusy(true);
    try {
      const bytes = await nextFile.arrayBuffer();
      const result = await crypto.subtle.digest(nextAlgorithm, bytes);
      setDigest(Array.from(new Uint8Array(result), b => b.toString(16).padStart(2, "0")).join(""));
    } catch { setError(t("hash.failed")); } finally { setBusy(false); }
  }
  const expectedValid = !expected.trim() || /^[a-f\d]+$/i.test(expected.trim());
  const match = !!digest && !!expected.trim() && expectedValid && digest === expected.trim().toLowerCase();
  return <main className="container mx-auto max-w-3xl px-4 py-12"><header className="text-center mb-10"><h1 className="text-4xl font-extrabold mb-3">{t("hash.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("hash.subtitle")}</p><PrivacyBadge localProcessing /></header>
    <section className="min-w-0 space-y-5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
      <label className="block min-w-0 font-medium">{t("hash.file")}<input type="file" aria-invalid={!!error || undefined} aria-describedby={error ? "hash-file-error" : undefined} onChange={e => void calculate(e.target.files?.[0] ?? null)} className="mt-2 block min-h-11 min-w-0 w-full rounded-lg border border-gray-300 bg-gray-50 p-2 text-sm dark:border-gray-700 dark:bg-gray-800 file:mr-3 file:rounded-md file:border-0 file:bg-gray-200 file:px-3 file:py-1.5 file:text-sm dark:file:bg-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" /></label>
      <label className="block min-w-0 font-medium">{t("hash.algorithm")}<select value={algorithm} onChange={e => { const next = e.target.value as typeof algorithm; setAlgorithm(next); if (file) void calculate(file, next); }} className="mt-2 block min-h-11 min-w-0 w-full rounded-lg border bg-gray-50 p-2 dark:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300"><option>SHA-256</option><option>SHA-384</option><option>SHA-512</option></select></label>
      {file && <p className="break-all text-sm text-gray-600 dark:text-gray-400">{file.name} · {file.size.toLocaleString()} bytes</p>}
      {busy && <p aria-live="polite" role="status" className="dark:text-gray-100">{t("hash.calculating")}</p>}
      {digest && <label className="block min-w-0 font-medium">{t("hash.result")}<textarea readOnly value={digest} rows={3} className="mt-2 block min-h-11 min-w-0 w-full break-all rounded-lg border bg-gray-50 p-3 font-mono text-sm dark:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300" /></label>}
      <label className="block min-w-0 font-medium">{t("hash.expected")}<input aria-invalid={expected !== "" && !expectedValid ? true : undefined} aria-describedby={expected !== "" && !expectedValid ? "hash-expected-error" : undefined} value={expected} onChange={e => setExpected(e.target.value)} className="mt-2 block min-h-11 min-w-0 w-full rounded-lg border bg-gray-50 p-3 font-mono dark:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300" /></label>
      {error && <p id="hash-file-error" role="alert" className="text-red-600 dark:text-red-400">{error}</p>}{expected && !expectedValid && <p id="hash-expected-error" role="alert" className="text-red-600 dark:text-red-400">{t("hash.invalidExpected")}</p>}
      {digest && expectedValid && expected.trim() && <p aria-live="polite" className={match ? "text-green-700 dark:text-green-300" : "text-red-600 dark:text-red-400"}>{match ? t("hash.match") : t("hash.noMatch")}</p>}
      <p className="text-sm text-gray-600 dark:text-gray-400">{t("hash.note")}</p>
    </section><div className="mt-10"><RelatedTools currentPath="/file-hash-checker" /></div></main>;
}
