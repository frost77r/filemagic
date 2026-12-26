"use client";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

function randomBytes(length: number) { const bytes = new Uint8Array(length); crypto.getRandomValues(bytes); return bytes; }
function randomIndex(max: number) { const limit = Math.floor(256 / max) * max; let value; do { value = randomBytes(1)[0]; } while (value >= limit); return value % max; }
function securePick(alphabet: string, count: number) { return Array.from({ length: count }, () => alphabet[randomIndex(alphabet.length)]); }
function secureShuffle<T>(items: T[]) { const result = [...items]; for (let i = result.length - 1; i > 0; i--) { const j = randomIndex(i + 1); [result[i], result[j]] = [result[j], result[i]]; } return result; }

export default function PasswordGenerator() {
  const { t, locale } = useI18n();
  const [mode, setMode] = useState<"password" | "token">("password");
  const [length, setLength] = useState("20"); const [count, setCount] = useState("1");
  const [lower, setLower] = useState(true); const [upper, setUpper] = useState(true); const [digits, setDigits] = useState(true); const [symbols, setSymbols] = useState(false);
  const [bytes, setBytes] = useState("32"); const [format, setFormat] = useState<"hex" | "base64url">("hex");
  const [results, setResults] = useState<string[]>([]); const [error, setError] = useState(""); const [copied, setCopied] = useState(false); const [copyError, setCopyError] = useState(false); const [generation, setGeneration] = useState(0);
  const copyRequest = useRef(0);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { copyRequest.current++; if (copyTimer.current) clearTimeout(copyTimer.current); }, []);
  function resetCopyFeedback() {
    copyRequest.current++;
    if (copyTimer.current) { clearTimeout(copyTimer.current); copyTimer.current = null; }
    setCopied(false); setCopyError(false);
  }
  function invalidateResults() { resetCopyFeedback(); setResults([]); setError(""); }
  function generate() {
    resetCopyFeedback();
    setError("");
    invalidateResults();
    try {
      if (!globalThis.crypto?.getRandomValues) throw new Error();
      if (!/^\d+$/.test(count) || Number(count) < 1 || Number(count) > 20) {
        setError("Enter a whole number from 1 to 20."); return;
      }
      if (mode === "password") {
        if (!/^\d+$/.test(length) || Number(length) < 8 || Number(length) > 128) {
          setError("Enter a whole password length from 8 to 128."); return;
        }
        const groups = [lower ? "abcdefghijkmnopqrstuvwxyz" : "", upper ? "ABCDEFGHJKLMNPQRSTUVWXYZ" : "", digits ? "23456789" : "", symbols ? "!@#$%^&*()-_=+[]{};:,.?" : ""].filter(Boolean);
        if (!groups.length) { setError(t("password.noCharset")); return; }
        const size = Math.max(groups.length, Number(length)); const alphabet = groups.join("");
        setResults(Array.from({ length: Number(count) }, () => secureShuffle([...groups.flatMap(group => securePick(group, 1)), ...securePick(alphabet, size - groups.length)]).join("")));
      } else {
        if (!/^\d+$/.test(bytes) || Number(bytes) < 1 || Number(bytes) > 128) {
          setError("Enter a whole token size from 1 to 128 bytes."); return;
        }
        setResults(Array.from({ length: Number(count) }, () => {
          const data = randomBytes(Number(bytes));
          return format === "hex" ? Array.from(data, byte => byte.toString(16).padStart(2, "0")).join("") : btoa(String.fromCharCode(...data)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
        }));
      }
      setGeneration(value => value + 1);
    } catch { setError(t("password.unsupported")); }
  }
  const choices = [{ checked: lower, set: setLower, label: t("password.lower") }, { checked: upper, set: setUpper, label: t("password.upper") }, { checked: digits, set: setDigits, label: t("password.digits") }, { checked: symbols, set: setSymbols, label: t("password.symbols") }];
  const copyFailed = ({ zh: "剪贴板不可用，请手动选择并复制内容。", ja: "クリップボードを利用できません。値を手動で選択してコピーしてください。", ko: "클립보드를 사용할 수 없습니다. 값을 직접 선택해 복사하세요.", es: "El portapapeles no está disponible; selecciona los valores manualmente." } as Record<string, string>)[locale] ?? "Clipboard unavailable. Select and copy the generated passwords manually.";
  async function copyResults() { const request = ++copyRequest.current; const value = results.join("\n"); if (copyTimer.current) { clearTimeout(copyTimer.current); copyTimer.current = null; } setCopied(false); setCopyError(false); try { if (!navigator.clipboard?.writeText) throw new Error(); await navigator.clipboard.writeText(value); if (request !== copyRequest.current) return; setCopied(true); copyTimer.current = setTimeout(() => { if (request === copyRequest.current) setCopied(false); copyTimer.current = null; }, 1500); } catch { if (request === copyRequest.current) setCopyError(true); } }
  const changeMode = (nextMode: "password" | "token") => { setMode(nextMode); setError(""); invalidateResults(); };
  return <main className="container mx-auto max-w-3xl px-4 py-12"><header className="text-center mb-10"><h1 className="text-4xl font-extrabold mb-3">{t("password.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("password.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="space-y-5 rounded-2xl border bg-white dark:bg-gray-900 p-6"><div role="group" aria-label={`${t("password.passwordMode")} / ${t("password.tokenMode")}`} className="flex flex-wrap gap-2"><button type="button" aria-pressed={mode === "password"} onClick={() => changeMode("password")} className="min-h-11 rounded-lg bg-violet-700 px-4 py-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:focus-visible:outline-violet-300">{t("password.passwordMode")}</button><button type="button" aria-pressed={mode === "token"} onClick={() => changeMode("token")} className="min-h-11 rounded-lg bg-gray-700 px-4 py-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:focus-visible:outline-violet-300 dark:bg-gray-700">{t("password.tokenMode")}</button></div>{mode === "password" ? <><label className="block">{t("password.length")}<input type="number" min="8" max="128" value={length} onChange={e => { setLength(e.target.value); invalidateResults(); }} className="min-h-11 mt-1 block w-full max-w-full rounded border bg-transparent p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:focus-visible:outline-violet-300" /></label><div className="flex flex-wrap gap-4">{choices.map(item => <label key={item.label} className="flex min-h-11 min-w-0 items-center gap-2"><input type="checkbox" className="size-4 shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900" checked={item.checked} onChange={e => { item.set(e.target.checked); invalidateResults(); }} />{item.label}</label>)}</div></> : <><label className="block">{t("password.bytes")}<input type="number" min="1" max="128" value={bytes} onChange={e => { setBytes(e.target.value); invalidateResults(); }} className="min-h-11 mt-1 block w-full max-w-full rounded border bg-transparent p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:focus-visible:outline-violet-300" /></label><label>{t("password.format")} <select value={format} onChange={e => { setFormat(e.target.value as typeof format); invalidateResults(); }} className="min-h-11 min-w-0 max-w-full rounded border bg-transparent p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:focus-visible:outline-violet-300"><option value="hex">Hex</option><option value="base64url">Base64URL</option></select></label></>}<label className="block">{t("password.count")}<input type="number" min="1" max="20" value={count} onChange={e => { setCount(e.target.value); invalidateResults(); }} className="min-h-11 mt-1 block w-full max-w-full rounded border bg-transparent p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:focus-visible:outline-violet-300" /></label><button type="button" onClick={generate} className="min-h-11 rounded-full bg-violet-700 px-5 py-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:focus-visible:outline-violet-300">{t("password.generate")}</button>{error && <p role="alert" className="text-red-600 dark:text-red-400">{error}</p>}<p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{generation > 0 && results.length > 0 ? `Generation ${generation} complete. ${results.length} credentials generated.` : ""}</p>{results.map((result, i) => <code key={i} className="block break-all rounded bg-gray-100 dark:bg-gray-800 p-3">{result}</code>)}{results.length > 0 && <button type="button" onClick={() => void copyResults()} className="inline-flex min-h-11 items-center rounded px-2 text-violet-700 underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:focus-visible:outline-violet-300 dark:text-violet-300">{copied ? t("password.copied") : t("password.copy")}</button>}{copyError && <p role="alert" className="text-red-600 dark:text-red-400">{copyFailed}</p>}<p className="text-sm text-gray-500 dark:text-gray-400">{t("password.note")}</p></section><div className="mt-10"><RelatedTools currentPath="/password-generator" /></div></main>;
}
