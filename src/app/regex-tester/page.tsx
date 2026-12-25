"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
const MAX_PATTERN_LENGTH = 10_000;
const MAX_TEXT_LENGTH = 200_000;
const MAX_MATCHES = 1_000;

function advanceAfterEmptyMatch(index: number, text: string, unicode: boolean): number {
  if (!unicode || index + 1 >= text.length) return index + 1;
  const first = text.charCodeAt(index);
  const second = text.charCodeAt(index + 1);
  return first >= 0xd800 && first <= 0xdbff && second >= 0xdc00 && second <= 0xdfff
    ? index + 2
    : index + 1;
}

export default function RegexTester() {
  const { t } = useI18n();
  const [pattern, setPattern] = useState("\\b\\w+\\b");
  const [text, setText] = useState("Test a regular expression here.");
  const [flags, setFlags] = useState("g");

  let matches: RegExpExecArray[] = [];
  let error = "";
  let matchLimitReached = false;
  const inputTooLong = pattern.length > MAX_PATTERN_LENGTH || text.length > MAX_TEXT_LENGTH;

  if (inputTooLong) {
    error = `Pattern is limited to ${MAX_PATTERN_LENGTH.toLocaleString()} characters and test text to ${MAX_TEXT_LENGTH.toLocaleString()} characters.`;
  } else {
    try {
      const re = new RegExp(pattern, flags);

      // A non-global expression always returns the same match. Looping over it
      // would keep rendering forever, so only iterate when exec() advances.
      if (!re.global && !re.sticky) {
        const match = re.exec(text);
        if (match) matches.push(match);
      } else {
        while (matches.length < MAX_MATCHES) {
          const match = re.exec(text);
          if (!match) break;
          matches.push(match);
          if (!match[0]) re.lastIndex = advanceAfterEmptyMatch(re.lastIndex, text, re.unicode || re.unicodeSets);
        }
        if (matches.length === MAX_MATCHES && re.exec(text)) matchLimitReached = true;
      }
    } catch {
      error = t("regex.invalid");
    }
  }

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
              className="min-h-11 min-w-0 flex-1 rounded border bg-gray-50 p-3 font-mono focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-600 dark:bg-gray-800"
            />
            <span>/</span>
            <input
              aria-label={t("regex.flags")}
              aria-invalid={!!error}
              aria-describedby={error ? "regex-error" : undefined}
              value={flags}
              onChange={(event) => setFlags(event.target.value)}
              maxLength={100}
              className="min-h-11 w-20 min-w-0 rounded border bg-gray-50 p-3 font-mono focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-600 dark:bg-gray-800"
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
            className="mt-2 block min-h-11 min-w-0 w-full max-w-full rounded border bg-gray-50 p-3 font-mono text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-600 dark:bg-gray-800"
          />
        </label>
        {error ? (
          <p id="regex-error" role="alert" className="mt-3 text-red-600 dark:text-red-400">{error}</p>
        ) : (
          <>
            <p aria-live="polite" aria-atomic="true" className="mt-4 font-semibold">
              {t("regex.matches").replace("{count}", String(matches.length))}
              {matchLimitReached && <span className="ml-2 text-amber-700 dark:text-amber-400">(showing first {MAX_MATCHES.toLocaleString()} matches; more matches were omitted)</span>}
            </p>
            <ol tabIndex={0} aria-label={t("regex.matches").replace("{count}",String(matches.length))} className="mt-2 max-h-72 list-inside list-decimal overflow-auto rounded bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900">
              {matches.map((match, index) => (
                <li key={`${index}-${match.index}`} className="font-mono text-sm">
                  <span className="break-all">{JSON.stringify(match[0])}</span> <span className="text-gray-500 dark:text-gray-400">{t("regex.index")}: {match.index}</span>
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
