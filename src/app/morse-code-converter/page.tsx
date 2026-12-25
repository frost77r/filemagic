"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

const pairs: Record<string, string> = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---",
  K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-",
  U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..", 0: "-----", 1: ".----", 2: "..---",
  3: "...--", 4: "....-", 5: ".....", 6: "-....", 7: "--...", 8: "---..", 9: "----.", ".": ".-.-.-",
  ",": "--..--", "?": "..--..", "'": ".----.", "!": "-.-.--", "/": "-..-.", "(": "-.--.", ")": "-.--.-",
  "&": ".-...", ":": "---...", ";": "-.-.-.", "=": "-...-", "+": ".-.-.", "-": "-....-", '"': ".-..-.",
  "$": "...-..-", "@": ".--.-.",
};
const reverse = Object.fromEntries(Object.entries(pairs).map(([key, value]) => [value, key])) as Record<string, string>;

type Conversion = { output: string; invalid: string[] };

function convert(input: string, mode: "encode" | "decode"): Conversion {
  if (mode === "encode") {
    const invalid = new Set<string>();
    const output = input.trim().split(/\s+/u).filter(Boolean).map((word) => Array.from(word.toUpperCase(), (character) => {
      const code = pairs[character];
      if (!code) {
        invalid.add(character);
        return "�";
      }
      return code;
    }).join(" ")).join(" / ");
    return { output, invalid: [...invalid] };
  }

  const invalid = new Set<string>();
  const trimmed = input.trim();
  if (!trimmed) return { output: "", invalid: [] };
  const output = trimmed.split(/\s*\/\s*|\s{3,}/).map((word) => word.trim().split(/\s+/).filter(Boolean).map((code) => {
    const character = reverse[code];
    if (!character) {
      invalid.add(code);
      return "�";
    }
    return character;
  }).join("")).join(" ");
  return { output, invalid: [...invalid] };
}

export default function MorseCodeConverter() {
  const { t } = useI18n();
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [input, setInput] = useState("");
  const conversion = useMemo(() => convert(input, mode), [input, mode]);

  return <main className="container mx-auto max-w-4xl px-4 py-12">
    <header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t("morse.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("morse.subtitle")}</p><PrivacyBadge localProcessing /></header>
    <section className="rounded-2xl border bg-white p-5 dark:bg-gray-900">
      <label className="font-medium">{t("morse.mode")}<select value={mode} onChange={e => setMode(e.target.value as "encode" | "decode")} className="mt-2 block w-full rounded-lg border bg-gray-50 p-3 dark:bg-gray-800"><option value="encode">{t("morse.encode")}</option><option value="decode">{t("morse.decode")}</option></select></label>
      <div className="mt-4 grid gap-4 md:grid-cols-2"><label className="font-medium">{t("morse.input")}<textarea value={input} onChange={e => setInput(e.target.value)} rows={8} className="mt-2 block w-full rounded-lg border bg-gray-50 p-3 font-mono dark:bg-gray-800" /></label><label className="font-medium">{t("morse.output")}<textarea readOnly value={conversion.output} rows={8} className="mt-2 block w-full rounded-lg border bg-gray-50 p-3 font-mono dark:bg-gray-800" /></label></div>
      {conversion.invalid.length > 0 && <p role="alert" className="mt-3 text-sm text-amber-700 dark:text-amber-400">{t("morse.invalid")} <span className="font-mono">{conversion.invalid.join(", ")}</span></p>}
    </section>
    <div className="mt-10"><RelatedTools currentPath="/morse-code-converter" /></div>
  </main>;
}

export {};
