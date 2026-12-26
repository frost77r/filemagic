"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
const MAX_PATTERN_LENGTH = 10_000;
const MAX_TEXT_LENGTH = 200_000;
const MAX_MATCHES = 1_000;


type Match = { value: string; index: number };

export default function RegexTester() {
  const { t } = useI18n();
  const [pattern, setPattern] = useState("\\b\\w+\\b");
  const [text, setText] = useState("Test a regular expression here.");
  const [flags, setFlags] = useState("g");

  const [matches, setMatches] = useState<Match[]>([]);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [matchLimitReached, setMatchLimitReached] = useState(false);

  useEffect(() => {
    setMatches([]);
    setError("");
    setMatchLimitReached(false);
    if (pattern.length > MAX_PATTERN_LENGTH || text.length > MAX_TEXT_LENGTH) {
      setError(`Pattern is limited to ${MAX_PATTERN_LENGTH.toLocaleString()} characters and test text to ${MAX_TEXT_LENGTH.toLocaleString()} characters.`);
      setPending(false);
      return;
    }
    let worker: Worker;
    try {
      const source = `onmessage = ({ data }) => {
  try {
    const re = new RegExp(data.pattern, data.flags);
    const matches = [];
    const advance = (index) => {
      if (!(re.unicode || re.unicodeSets) || index + 1 >= data.text.length) return index + 1;
      const first = data.text.charCodeAt(index);
      const second = data.text.charCodeAt(index + 1);
      return first >= 0xd800 && first <= 0xdbff && second >= 0xdc00 && second <= 0xdfff ? index + 2 : index + 1;
    };
    if (!re.global && !re.sticky) {
      const match = re.exec(data.text);
      if (match) matches.push({ value: match[0], index: match.index });
      postMessage({ matches, truncated: false });
      return;
    }
    while (matches.length < ${MAX_MATCHES}) {
      const match = re.exec(data.text);
      if (!match) break;
      matches.push({ value: match[0], index: match.index });
      if (!match[0]) re.lastIndex = advance(re.lastIndex);
    }
    postMessage({ matches, truncated: matches.length === ${MAX_MATCHES} && re.exec(data.text) !== null });
  } catch (error) { postMessage({ error: error instanceof Error ? error.message : 'invalid' }); }
};`;
      const url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
      worker = new Worker(url);
      URL.revokeObjectURL(url);
    } catch {
      setPending(false);
      setError("Regular expression worker is unavailable in this browser.");
      return;
    }
    setPending(true);
    const timeout = window.setTimeout(() => {
      worker.terminate();
      setPending(false);
      setError("The regular expression took too long. Try a simpler pattern or shorter test text.");
    }, 1000);
    worker.onmessage = (event: MessageEvent<{ matches?: Match[]; truncated?: boolean; error?: string }>) => {
      window.clearTimeout(timeout);
      setPending(false);
      if (event.data.error) { setError(t("regex.invalid")); return; }
      setMatches(event.data.matches ?? []);
      setMatchLimitReached(Boolean(event.data.truncated));
    };
    worker.onerror = () => {
      window.clearTimeout(timeout);
      setPending(false);
      setError(t("regex.invalid"));
      worker.terminate();
    };
    worker.postMessage({ pattern, flags, text });
    return () => { window.clearTimeout(timeout); worker.terminate(); };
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
            <input
              aria-label={t("regex.pattern")}
              aria-invalid={!!error}
              aria-describedby={error ? "regex-error" : undefined}
              value={pattern}
              onChange={(event) => setPattern(event.target.value)}
              maxLength={MAX_PATTERN_LENGTH + 1}
              className="min-h-11 min-w-0 flex-1 rounded border bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900"
            />
            <span>/</span>
            <input
              aria-label={t("regex.flags")}
              aria-invalid={!!error}
              aria-describedby={error ? "regex-error" : undefined}
              value={flags}
              onChange={(event) => setFlags(event.target.value)}
              maxLength={100}
              className="min-h-11 w-20 min-w-0 rounded border bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900"
            />
          </div>
        </label>
        <label className="mt-4 block font-medium">
          {t("regex.testText")}
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            maxLength={MAX_TEXT_LENGTH + 1}
            rows={8}
            className="mt-2 block min-h-11 min-w-0 w-full max-w-full rounded border bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900"
          />
        </label>
        {error ? (
          <p id="regex-error" role="alert" className="mt-3 text-red-600 dark:text-red-400">{error}</p>
        ) : (
          <>
            {pending && <p role="status" className="mt-3">Testing pattern…</p>}
            {!pending && <p aria-live="polite" aria-atomic="true" className="mt-4 font-semibold">
              {t("regex.matches").replace("{count}", String(matches.length))}
              {matchLimitReached && <span className="ml-2 text-amber-700 dark:text-amber-400">(showing first {MAX_MATCHES.toLocaleString()} matches; more matches were omitted)</span>}
            </p>}
            <ol tabIndex={0} aria-label={t("regex.matches").replace("{count}",String(matches.length))} className="mt-2 max-h-72 list-inside list-decimal overflow-auto rounded bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900">
              {matches.map((match, index) => (
                <li key={`${index}-${match.index}`} className="font-mono text-sm">
                  <span className="break-all">{JSON.stringify(match.value)}</span> <span className="text-gray-500 dark:text-gray-400">{t("regex.index")}: {match.index}</span>
                </li>
              ))}
            </ol>
          </>
        )}
      </section>
      <div className="mt-10"><RelatedTools currentPath="/regex-tester" /></div>
    </main>
  );
}
