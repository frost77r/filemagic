"use client";
import { useState } from "react";
import { parse, stringify } from "yaml";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
function canonicalDecimal(value: string) {
  const match = /^(-?)(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(value);
  if (!match) return null;
  const fraction = match[3] || "";
  let digits = `${match[2]}${fraction}`.replace(/^0+/, "");
  if (!digits) return "0";
  let exponent = Number(match[4] || 0) - fraction.length;
  while (digits.endsWith("0")) { digits = digits.slice(0, -1); exponent += 1; }
  return `${match[1]}${digits}e${exponent}`;
}
function rejectRoundedJsonNumbers(source: string) {
  let inString = false;
  let escaped = false;
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') inString = false;
      continue;
    }
    if (char === '"') { inString = true; continue; }
    if (char === "-" || (char >= "0" && char <= "9")) {
      const token = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/.exec(source.slice(i))?.[0];
      if (token) {
        const parsed = Number(token);
        if (!Number.isFinite(parsed) || Object.is(parsed, -0) || (Number.isInteger(parsed) && !Number.isSafeInteger(parsed)) || canonicalDecimal(token) !== canonicalDecimal(String(parsed))) {
          throw new Error("JSON number cannot be represented precisely");
        }
        i += token.length - 1;
      }
    }
  }
}
function rejectUnsafeYamlNumbers(value: unknown): void {
  if (typeof value === "number") {
    if (!Number.isFinite(value) || (Number.isInteger(value) && !Number.isSafeInteger(value))) throw new Error("YAML number cannot be represented precisely");
  } else if (Array.isArray(value)) {
    value.forEach(rejectUnsafeYamlNumbers);
  } else if (value !== null && typeof value === "object") {
    Object.values(value).forEach(rejectUnsafeYamlNumbers);
  }
}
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
export default function JsonYaml() { const {t}=useI18n(); const [input,setInput]=useState('{\n  "hello": "world"\n}'); const [output,setOutput]=useState(""); const [error,setError]=useState(""); const [direction,setDirection]=useState("json-yaml");
 function invalidate(){setOutput("");setError("");}
 function convert(){setOutput("");setError("");if(input.length>MAX_INPUT){setError(t("convert.invalid"));return;}try{let value: unknown;if(direction==="json-yaml"){rejectRoundedJsonNumbers(input);value=JSON.parse(input);}else{value=parse(input);rejectUnsafeYamlNumbers(value);}if(value===undefined)throw new Error("empty");const converted=direction==="json-yaml"?stringify(value):jsonOutput(value);if(converted===undefined||converted.length>MAX_OUTPUT)throw new Error("tooLarge");setOutput(converted);}catch{setOutput("");setError(t("convert.invalid"));}}
 return <main className="container mx-auto max-w-5xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t("convert.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("convert.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="min-w-0 rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 dark:border-gray-800 dark:bg-gray-900"><label className="block min-w-0 font-medium">{t("convert.direction")}<select value={direction} onChange={e=>{setDirection(e.target.value);invalidate();}} className="mt-2 block min-h-11 min-w-0 max-w-full rounded-lg border border-gray-300 bg-gray-50 p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900"><option value="json-yaml">JSON → YAML</option><option value="yaml-json">YAML → JSON</option></select></label><div className="mt-4 grid min-w-0 gap-4 md:grid-cols-2"><label className="min-w-0 font-medium">{t("convert.input")}<textarea value={input} maxLength={MAX_INPUT} onChange={e=>{setInput(e.target.value);invalidate();}} rows={16} spellCheck={false} className="mt-2 block min-h-44 min-w-0 w-full max-w-full rounded-lg border border-gray-300 bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" /><span className="text-xs text-gray-500 dark:text-gray-400">{input.length.toLocaleString()} / {MAX_INPUT.toLocaleString()}</span></label><label className="min-w-0 font-medium">{t("convert.output")}<textarea readOnly value={output} rows={16} spellCheck={false} className="mt-2 block min-h-44 min-w-0 w-full max-w-full rounded-lg border border-gray-300 bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" /></label></div>{error&&<p role="alert" className="mt-3 text-red-600 dark:text-red-400">{error}</p>}<button type="button" onClick={convert} className="mt-4 min-h-11 rounded-lg bg-primary-600 px-5 py-2 font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900">{t("convert.action")}</button></section><div className="mt-10"><RelatedTools currentPath="/json-yaml-converter" /></div></main> }
export {};
