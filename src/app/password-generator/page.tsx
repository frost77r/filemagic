"use client";
import { useRef, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

function randomBytes(length: number) { const bytes = new Uint8Array(length); crypto.getRandomValues(bytes); return bytes; }
function randomIndex(max: number) { const limit = Math.floor(256 / max) * max; let value = 255; while (value >= limit) value = randomBytes(1)[0]; return value % max; }
function securePick(alphabet: string, count: number) { return Array.from({ length: count }, () => alphabet[randomIndex(alphabet.length)]); }
function secureShuffle<T>(items: T[]) { const result = [...items]; for (let i = result.length - 1; i > 0; i--) { const j = randomIndex(i + 1); [result[i], result[j]] = [result[j], result[i]]; } return result; }

export default function PasswordGenerator() {
  const { t } = useI18n();
  const [mode, setMode] = useState<"password" | "token">("password");
  const [length, setLength] = useState(20); const [count, setCount] = useState(1);
  const [lower, setLower] = useState(true); const [upper, setUpper] = useState(true); const [digits, setDigits] = useState(true); const [symbols, setSymbols] = useState(false);
  const [bytes, setBytes] = useState(32); const [format, setFormat] = useState<"hex" | "base64url">("hex");
  const [results, setResults] = useState<string[]>([]); const [error, setError] = useState(""); const [copied, setCopied] = useState(false); const [copyError, setCopyError] = useState(false);
  const copyRequest = useRef(0);
  function invalidateResults() { copyRequest.current += 1; setResults([]); setCopied(false); setCopyError(false); }
  function generate() {
    setError("");
    invalidateResults();
    try {
      if (!globalThis.crypto?.getRandomValues) throw new Error();
      if (!/^\d+$/.test(String(count)) || !Number.isInteger(count) || count < 1 || count > 20) {
        setError("Enter a whole number from 1 to 20."); return;
      }
      if (mode === "password") {
        if (!/^\d+$/.test(String(length)) || !Number.isInteger(length) || length < 8 || length > 128) {
          setError("Enter a whole password length from 8 to 128."); return;
        }
        const groups = [lower ? "abcdefghijkmnopqrstuvwxyz" : "", upper ? "ABCDEFGHJKLMNPQRSTUVWXYZ" : "", digits ? "23456789" : "", symbols ? "!@#$%^&*()-_=+[]{};:,.?" : ""].filter(Boolean);
        if (!groups.length) { setError(t("password.noCharset")); return; }
        const size = Math.max(groups.length, length); const alphabet = groups.join("");
        setResults(Array.from({ length: count }, () => secureShuffle([...groups.flatMap(group => securePick(group, 1)), ...securePick(alphabet, size - groups.length)]).join("")));
      } else {
        if (!/^\d+$/.test(String(bytes)) || !Number.isInteger(bytes) || bytes < 1 || bytes > 128) {
          setError("Enter a whole token size from 1 to 128 bytes."); return;
        }
        setResults(Array.from({ length: count }, () => {
          const data = randomBytes(bytes);
          return format === "hex" ? Array.from(data, byte => byte.toString(16).padStart(2, "0")).join("") : btoa(String.fromCharCode(...data)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
        }));
      }
    } catch { setError(t("password.unsupported")); }
  }
  const choices = [{ checked: lower, set: setLower, label: t("password.lower") }, { checked: upper, set: setUpper, label: t("password.upper") }, { checked: digits, set: setDigits, label: t("password.digits") }, { checked: symbols, set: setSymbols, label: t("password.symbols") }];
  async function copyResults() {
    const request = ++copyRequest.current;
    const copiedText = results.join("\n");
    try {
      await navigator.clipboard.writeText(copiedText);
      if (copyRequest.current !== request) return;
      setCopied(true);
      setCopyError(false);
      window.setTimeout(() => {
        if (copyRequest.current === request) setCopied(false);
      }, 1500);
    } catch {
      if (copyRequest.current !== request) return;
      setCopied(false);
      setCopyError(true);
    }
  }
  const changeMode = (nextMode: "password" | "token") => { setMode(nextMode); setError(""); invalidateResults(); };
  return <main className="container mx-auto max-w-3xl px-4 py-12"><header className="text-center mb-10"><h1 className="text-4xl font-extrabold mb-3">{t("password.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("password.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="space-y-5 rounded-2xl border bg-white dark:bg-gray-900 p-6"><div className="flex gap-2"><button type="button" onClick={() => changeMode("password")} className="rounded-lg bg-violet-600 px-4 py-2 text-white">{t("password.passwordMode")}</button><button type="button" onClick={() => changeMode("token")} className="rounded-lg bg-gray-100 dark:bg-gray-800 px-4 py-2">{t("password.tokenMode")}</button></div>{mode === "password" ? <><label className="block">{t("password.length")}<input type="number" min="8" max="128" value={length} onChange={e => { setLength(+e.target.value); invalidateResults(); }} className="mt-1 block rounded border bg-transparent p-2" /></label><div className="flex flex-wrap gap-4">{choices.map(item => <label key={item.label} className="flex items-center gap-2"><input type="checkbox" checked={item.checked} onChange={e => { item.set(e.target.checked); invalidateResults(); }} />{item.label}</label>)}</div></> : <><label className="block">{t("password.bytes")}<input type="number" min="1" max="128" value={bytes} onChange={e => { setBytes(+e.target.value); invalidateResults(); }} className="mt-1 block rounded border bg-transparent p-2" /></label><label>{t("password.format")} <select value={format} onChange={e => { setFormat(e.target.value as typeof format); invalidateResults(); }} className="rounded border bg-transparent p-2"><option value="hex">Hex</option><option value="base64url">Base64URL</option></select></label></>}<label className="block">{t("password.count")}<input type="number" min="1" max="20" value={count} onChange={e => { setCount(+e.target.value); invalidateResults(); }} className="mt-1 block rounded border bg-transparent p-2" /></label><button type="button" onClick={generate} className="rounded-full bg-violet-600 px-5 py-2 text-white">{t("password.generate")}</button>{error && <p role="alert" className="text-red-600">{error}</p>}{results.map((result, i) => <code key={i} className="block break-all rounded bg-gray-100 dark:bg-gray-800 p-3">{result}</code>)}{results.length > 0 && <button type="button" onClick={() => void copyResults()} className="text-violet-600">{copied ? t("password.copied") : t("password.copy")}</button>}{copyError && <p role="alert" className="text-red-600">Clipboard unavailable. Select and copy the generated passwords manually.</p>}<p className="text-sm text-gray-500">{t("password.note")}</p></section><div className="mt-10"><RelatedTools currentPath="/password-generator" /></div></main>;
}
