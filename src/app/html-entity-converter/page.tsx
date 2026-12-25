"use client";
import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

function encodeEntities(value: string) {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code >= 0xd800 && code <= 0xdbff) {
      const next = value.charCodeAt(i + 1);
      if (!(next >= 0xdc00 && next <= 0xdfff)) throw new Error("Input contains an unpaired high surrogate.");
      i++;
    } else if (code >= 0xdc00 && code <= 0xdfff) {
      throw new Error("Input contains an unpaired low surrogate.");
    }
  }
  return Array.from(value, (character) => {
    const code = character.codePointAt(0)!;
    if (character === "&") return "&amp;";
    if (character === "<") return "&lt;";
    if (character === ">") return "&gt;";
    if (character === '"') return "&quot;";
    if (character === "'") return "&#39;";
    return code > 127 ? `&#${code};` : character;
  }).join("");
}
function decodeEntities(value: string) {
  if (typeof document === "undefined") return value;
  const textarea = document.createElement("textarea");
  textarea.innerHTML = value;
  return textarea.value;
}
export default function HtmlEntityConverter() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const result = useMemo(() => {
    if (mode === "decode") return { output: decodeEntities(input), error: "" };
    try {
      return { output: encodeEntities(input), error: "" };
    } catch (cause) {
      return { output: "", error: cause instanceof Error ? cause.message : "Invalid Unicode input." };
    }
  }, [input, mode]);
  return <main className="container mx-auto max-w-4xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t("entities.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("entities.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="rounded-2xl border bg-white p-5 dark:bg-gray-900"><label className="font-medium">{t("entities.mode")}<select value={mode} onChange={e=>setMode(e.target.value as "encode"|"decode")} className="mt-2 block w-full rounded-lg border bg-gray-50 p-3 dark:bg-gray-800"><option value="encode">{t("entities.encode")}</option><option value="decode">{t("entities.decode")}</option></select></label><div className="mt-4 grid gap-4 md:grid-cols-2"><label className="font-medium">{t("entities.input")}<textarea value={input} onChange={e=>setInput(e.target.value)} rows={10} className="mt-2 block w-full rounded-lg border bg-gray-50 p-3 font-mono text-sm dark:bg-gray-800" /></label><label className="font-medium">{t("entities.output")}<textarea readOnly value={result.output} rows={10} className="mt-2 block w-full rounded-lg border bg-gray-50 p-3 font-mono text-sm dark:bg-gray-800" /></label></div>{result.error && <p role="alert" className="mt-3 text-sm text-red-600">{result.error}</p>}<p className="mt-3 text-sm text-gray-500">{t("entities.note")}</p></section><div className="mt-10"><RelatedTools currentPath="/html-entity-converter" /></div></main>;
}
export {};
