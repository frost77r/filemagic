"use client";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

type Match = { value: string; index: number };

export default function RegexTester() {
  const { t } = useI18n();
  const [pattern, setPattern] = useState("\\b\\w+\\b");
  const [text, setText] = useState("Test a regular expression here.");
  const [flags, setFlags] = useState("g");
  const [matches, setMatches] = useState<Match[]>([]);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [truncated, setTruncated] = useState(false);

  useEffect(() => {
    setMatches([]);
    setError("");
    setTruncated(false);
    if (pattern.length > 512 || text.length > 100_000) {
      setError("Pattern is limited to 512 characters and test text to 100,000 characters.");
      setPending(false);
      return;
    }

    let worker: Worker;
    let timeout: number;
    try {
      const source = `onmessage = ({ data }) => {\n  try {\n    const re = new RegExp(data.pattern, data.flags);\n    const matches = [];\n    let match;\n    while ((match = re.exec(data.text)) !== null) {\n      if (matches.length === 1000) { postMessage({ matches, truncated: true }); return; }\n      matches.push({ value: match[0], index: match.index });\n      if (!re.global && !re.sticky) break;\n      if (!match[0]) re.lastIndex++;\n    }\n    postMessage({ matches, truncated: false });\n  } catch (error) { postMessage({ error: error instanceof Error ? error.message : 'invalid' }); }\n};`;
      const url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
      worker = new Worker(url);
      URL.revokeObjectURL(url);
    } catch {
      setPending(false);
      setError("Regular expression worker is unavailable in this browser.");
      return;
    }

    setPending(true);
    timeout = window.setTimeout(() => {
      worker.terminate();
      setPending(false);
      setError("The regular expression took too long. Try a simpler pattern or shorter test text.");
    }, 1000);
    worker.onmessage = (event: MessageEvent<{ matches?: Match[]; truncated?: boolean; error?: string }>) => {
      window.clearTimeout(timeout);
      setPending(false);
      if (event.data.error) {
        setError(t("regex.invalid"));
        return;
      }
      setMatches(event.data.matches ?? []);
      setTruncated(Boolean(event.data.truncated));
    };
    worker.onerror = () => {
      window.clearTimeout(timeout);
      setPending(false);
      setError(t("regex.invalid"));
      worker.terminate();
    };
    worker.postMessage({ pattern, flags, text });
    return () => {
      window.clearTimeout(timeout);
      worker.terminate();
    };
  }, [pattern, flags, text, t]);

  return (
    <main className="container mx-auto max-w-5xl px-4 py-12">
      <header className="mb-8 text-center">
        <h1 className="mb-3 text-4xl font-extrabold">{t("regex.title")}</h1>
        <p className="text-gray-600 dark:text-gray-400">{t("regex.subtitle")}</p>
        <PrivacyBadge localProcessing />
      </header>
      <section className="rounded-2xl border bg-white p-5 dark:bg-gray-900">
        <label className="block font-medium">
          {t("regex.pattern")}
          <div className="mt-2 flex items-center gap-2">
            <span>/</span>
            <input value={pattern} onChange={e => setPattern(e.target.value)} className="min-w-0 flex-1 rounded border bg-gray-50 p-3 font-mono dark:bg-gray-800" />
            <span>/</span>
            <input aria-label={t("regex.flags")} value={flags} onChange={e => setFlags(e.target.value)} className="w-20 rounded border bg-gray-50 p-3 font-mono dark:bg-gray-800" />
          </div>
        </label>
        <label className="mt-4 block font-medium">
          {t("regex.testText")}
          <textarea value={text} onChange={e => setText(e.target.value)} rows={8} className="mt-2 block w-full rounded border bg-gray-50 p-3 font-mono text-sm dark:bg-gray-800" />
        </label>
        {error ? (
          <p role="alert" className="mt-3 text-red-600">{error}</p>
        ) : (
          <>
            {pending && <p role="status" className="mt-3">Testing pattern…</p>}
            {!pending && <p className="mt-4 font-semibold">{t("regex.matches").replace("{count}", String(matches.length))}</p>}
            {truncated && <p role="status" className="mt-1 text-sm text-amber-700 dark:text-amber-300">Showing the first 1,000 matches. Refine the pattern or test text to see later matches.</p>}
            <ol className="mt-2 max-h-72 list-inside list-decimal overflow-auto rounded bg-gray-50 p-3 dark:bg-gray-800">
              {matches.map((match, index) => <li key={`${index}-${match.index}`} className="font-mono text-sm">{JSON.stringify(match.value)} <span className="text-gray-500">{t("regex.index")}: {match.index}</span></li>)}
            </ol>
          </>
        )}
      </section>
      <div className="mt-10"><RelatedTools currentPath="/regex-tester" /></div>
    </main>
  );
}
export {};
