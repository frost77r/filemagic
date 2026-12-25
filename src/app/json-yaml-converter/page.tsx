"use client";
import { useState } from "react";
import { parse, stringify } from "yaml";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

const MAX_INPUT = 200_000;
const MAX_OUTPUT = 1_000_000;

function jsonOutput(value: unknown) {
  const seen = new WeakSet<object>();
  let nodes = 0;
  return JSON.stringify(value, (_key, item: unknown) => {
    if (item && typeof item === "object") {
      nodes += 1;
      if (nodes > 100_000 || seen.has(item)) throw new Error("tooLarge");
      seen.add(item);
    }
    return item;
  }, 2);
}

export default function JsonYaml() {
  const { t } = useI18n();
  const [input, setInput] = useState(`{
  "hello": "world"
}`);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [direction, setDirection] = useState("json-yaml");
  function invalidate() { setOutput(""); setError(""); }
  function convert() {
    setOutput("");
    setError("");
    if (input.length > MAX_INPUT) { setError(t("convert.invalid")); return; }
    try {
      const value = direction === "json-yaml" ? JSON.parse(input) : parse(input);
      if (value === undefined) throw new Error("empty");
      const converted = direction === "json-yaml" ? stringify(value) : jsonOutput(value);
      if (converted === undefined || converted.length > MAX_OUTPUT) throw new Error("tooLarge");
      setOutput(converted);
    } catch (error) {
      setError(error instanceof Error && error.message === "tooLarge" ? t("convert.invalid") : t("convert.invalid"));
    }
  }
  return <main className="container mx-auto max-w-5xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t("convert.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("convert.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="rounded-2xl border bg-white p-5 dark:bg-gray-900"><label className="block font-medium">{t("convert.direction")}<select value={direction} onChange={e=>{setDirection(e.target.value);invalidate();}} className="mt-2 block rounded-lg border bg-gray-50 p-2 dark:bg-gray-800"><option value="json-yaml">JSON → YAML</option><option value="yaml-json">YAML → JSON</option></select></label><div className="mt-4 grid gap-4 md:grid-cols-2"><label className="font-medium">{t("convert.input")}<textarea value={input} maxLength={MAX_INPUT} onChange={e=>{setInput(e.target.value);invalidate();}} rows={16} spellCheck={false} className="mt-2 block w-full rounded-lg border bg-gray-50 p-3 font-mono text-sm dark:bg-gray-800" /><span className="text-xs text-gray-500">{input.length.toLocaleString()} / {MAX_INPUT.toLocaleString()}</span></label><label className="font-medium">{t("convert.output")}<textarea readOnly value={output} rows={16} spellCheck={false} className="mt-2 block w-full rounded-lg border bg-gray-50 p-3 font-mono text-sm dark:bg-gray-800" /></label></div>{error&&<p role="alert" className="mt-3 text-red-600">{error}</p>}<button onClick={convert} className="mt-4 rounded-lg bg-primary-600 px-5 py-2 font-semibold text-white">{t("convert.action")}</button></section><div className="mt-10"><RelatedTools currentPath="/json-yaml-converter" /></div></main>;
}
