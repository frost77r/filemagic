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
  const [length, setLength] = useState(20); const [count, setCount] = useState(1);
  const [lower, setLower] = useState(true); const [upper, setUpper] = useState(true); const [digits, setDigits] = useState(true); const [symbols, setSymbols] = useState(false);
  const [bytes, setBytes] = useState(32); const [format, setFormat] = useState<"hex" | "base64url">("hex");
  const [results, setResults] = useState<string[]>([]); const [error, setError] = useState(""); const [copied, setCopied] = useState(false);
  const copyRequest = useRef(0);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { copyRequest.current++; if (copyTimer.current) clearTimeout(copyTimer.current); }, []);
  function resetCopyFeedback() {
    copyRequest.current++;
    if (copyTimer.current) { clearTimeout(copyTimer.current); copyTimer.current = null; }
    setCopied(false);
  }
  function generate() {
    resetCopyFeedback();
    setError("");
    setResults([]);
    const validationMessage = ({ zh: "请输入有效范围内的整数：密码长度 8–128、令牌字节数 1–128、数量 1–20。", ja: "有効な整数を入力してください（パスワード長 8～128、トークンのバイト数 1～128、個数 1～20）。", ko: "유효한 정수를 입력하세요 (비밀번호 길이 8–128, 토큰 바이트 1–128, 개수 1–20).", es: "Introduce enteros válidos (longitud 8–128, bytes del token 1–128 y cantidad 1–20)." } as Record<string, string>)[locale] ?? "Enter valid whole numbers (password length 8–128, token bytes 1–128, and count 1–20).";
    if (!Number.isInteger(count) || count < 1 || count > 20 || (mode === "password" && (!Number.isInteger(length) || length < 8 || length > 128)) || (mode === "token" && (!Number.isInteger(bytes) || bytes < 1 || bytes > 128))) {
      setError(validationMessage);
      return;
    }
    try {
      if (!globalThis.crypto?.getRandomValues) throw new Error();
      const quantity = count;
      if (mode === "password") {
        const groups = [lower ? "abcdefghijkmnopqrstuvwxyz" : "", upper ? "ABCDEFGHJKLMNPQRSTUVWXYZ" : "", digits ? "23456789" : "", symbols ? "!@#$%^&*()-_=+[]{};:,.?" : ""].filter(Boolean);
        if (!groups.length) { setError(t("password.noCharset")); return; }
        const size = length; const alphabet = groups.join("");
        setResults(Array.from({ length: quantity }, () => secureShuffle([...groups.flatMap(group => securePick(group, 1)), ...securePick(alphabet, size - groups.length)]).join("")));
      } else {
        setResults(Array.from({ length: quantity }, () => {
          const data = randomBytes(bytes);
          return format === "hex" ? Array.from(data, byte => byte.toString(16).padStart(2, "0")).join("") : btoa(String.fromCharCode(...data)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
        }));
      }
    } catch { setError(t("password.unsupported")); }
  }
  const choices = [{ checked: lower, set: setLower, label: t("password.lower") }, { checked: upper, set: setUpper, label: t("password.upper") }, { checked: digits, set: setDigits, label: t("password.digits") }, { checked: symbols, set: setSymbols, label: t("password.symbols") }];
  const copyFailed = ({ zh: "剪贴板不可用，请手动选择并复制内容。", ja: "クリップボードを利用できません。値を手動で選択してコピーしてください。", ko: "클립보드를 사용할 수 없습니다. 값을 직접 선택해 복사하세요.", es: "El portapapeles no está disponible; selecciona los valores manualmente." } as Record<string, string>)[locale] ?? "Clipboard unavailable; select the values manually.";
  return <main className="container mx-auto max-w-3xl px-4 py-12"><header className="text-center mb-10"><h1 className="text-4xl font-extrabold mb-3">{t("password.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("password.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="space-y-5 rounded-2xl border bg-white dark:bg-gray-900 p-6"><div className="flex gap-2"><button onClick={() => setMode("password")} className="rounded-lg bg-violet-600 px-4 py-2 text-white">{t("password.passwordMode")}</button><button onClick={() => setMode("token")} className="rounded-lg bg-gray-100 dark:bg-gray-800 px-4 py-2">{t("password.tokenMode")}</button></div>{mode === "password" ? <><label className="block">{t("password.length")}<input type="number" min="8" max="128" value={length} onChange={e => setLength(+e.target.value)} className="mt-1 block rounded border bg-transparent p-2" /></label><div className="flex flex-wrap gap-4">{choices.map(item => <label key={item.label} className="flex items-center gap-2"><input type="checkbox" checked={item.checked} onChange={e => item.set(e.target.checked)} />{item.label}</label>)}</div></> : <><label className="block">{t("password.bytes")}<input type="number" min="1" max="128" value={bytes} onChange={e => setBytes(+e.target.value)} className="mt-1 block rounded border bg-transparent p-2" /></label><label>{t("password.format")} <select value={format} onChange={e => setFormat(e.target.value as typeof format)} className="rounded border bg-transparent p-2"><option value="hex">Hex</option><option value="base64url">Base64URL</option></select></label></>}<label className="block">{t("password.count")}<input type="number" min="1" max="20" value={count} onChange={e => setCount(+e.target.value)} className="mt-1 block rounded border bg-transparent p-2" /></label><button onClick={generate} className="rounded-full bg-violet-600 px-5 py-2 text-white">{t("password.generate")}</button>{error && <p role="alert" className="text-red-600">{error}</p>}{results.map((result, i) => <code key={i} className="block break-all rounded bg-gray-100 dark:bg-gray-800 p-3">{result}</code>)}{results.length > 0 && <button onClick={async () => { const request = ++copyRequest.current; const value = results.join("\n"); if (copyTimer.current) clearTimeout(copyTimer.current); try { if (!navigator.clipboard?.writeText) throw new Error(); await navigator.clipboard.writeText(value); if (request !== copyRequest.current) return; setCopied(true); copyTimer.current = setTimeout(() => { if (request === copyRequest.current) setCopied(false); copyTimer.current = null; }, 1500); } catch { if (request !== copyRequest.current) return; setCopied(false); setError(copyFailed); } }} className="text-violet-600">{copied ? t("password.copied") : t("password.copy")}</button>}<p className="text-sm text-gray-500">{t("password.note")}</p></section><div className="mt-10"><RelatedTools currentPath="/password-generator" /></div></main>;
}
