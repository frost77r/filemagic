"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

const MAX_INPUT_LENGTH = 100_000;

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
    if (code === 0 || (code >= 0xd800 && code <= 0xdfff)) return "&#65533;";
    if (code === 13) return "&#13;";
    if (character === "&") return "&amp;";
    if (character === "<") return "&lt;";
    if (character === ">") return "&gt;";
    if (character === '"') return "&quot;";
    if (character === "'") return "&#39;";
    if (code >= 128 && code <= 159) return character;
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
  const { t, locale } = useI18n();
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [status, setStatus] = useState<"" | "copied" | "clipboard">("");
  const copyRequest = useRef(0);
  const statusTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    copyRequest.current += 1;
    if (statusTimer.current !== null) clearTimeout(statusTimer.current);
  }, []);
  function resetStatus() {
    copyRequest.current += 1;
    if (statusTimer.current !== null) clearTimeout(statusTimer.current);
    statusTimer.current = null;
    setStatus("");
  }
  const messages = ({
    en: { limit: "Input is limited to 100,000 characters.", copy: "Copy output", copied: "Copied.", clipboard: "Clipboard unavailable; select the output manually.", clear: "Clear" },
    zh: { limit: "输入最多为 100,000 个字符。", copy: "复制输出", copied: "已复制。", clipboard: "剪贴板不可用，请手动选择输出。", clear: "清空" },
    ja: { limit: "入力は100,000文字までです。", copy: "出力をコピー", copied: "コピーしました。", clipboard: "クリップボードを利用できません。出力を手動で選択してください。", clear: "クリア" },
    ko: { limit: "입력은 최대 100,000자입니다.", copy: "출력 복사", copied: "복사했습니다.", clipboard: "클립보드를 사용할 수 없습니다. 출력을 직접 선택하세요.", clear: "지우기" },
    es: { limit: "La entrada está limitada a 100.000 caracteres.", copy: "Copiar salida", copied: "Copiado.", clipboard: "Portapapeles no disponible; selecciona la salida manualmente.", clear: "Borrar" },
  } as const)[locale as "en" | "zh" | "ja" | "ko" | "es"] ?? {
    limit: "Input is limited to 100,000 characters.", copy: "Copy output", copied: "Copied.", clipboard: "Clipboard unavailable; select the output manually.", clear: "Clear",
  };
  const overLimit = input.length > MAX_INPUT_LENGTH;
  const result = useMemo(() => {
    if (overLimit) return { output: "", error: "" };
    if (mode === "decode") return { output: decodeEntities(input), error: "" };
    try { return { output: encodeEntities(input), error: "" }; }
    catch (cause) { return { output: "", error: cause instanceof Error ? cause.message : "Invalid Unicode input." }; }
  }, [input, mode, overLimit]);
  const output = result.output;
  async function copyOutput() {
    const request = ++copyRequest.current;
    if (statusTimer.current !== null) clearTimeout(statusTimer.current);
    statusTimer.current = null;
    setStatus("");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(output);
      if (request === copyRequest.current) {
        setStatus("copied");
        statusTimer.current = setTimeout(() => { if (request === copyRequest.current) setStatus(""); statusTimer.current = null; }, 1800);
      }
    } catch {
      if (request === copyRequest.current) setStatus("clipboard");
    }
  }
  return <main className="container mx-auto max-w-4xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t("entities.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("entities.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="min-w-0 rounded-2xl border bg-white p-5 dark:bg-gray-900"><label className="font-medium">{t("entities.mode")}<select value={mode} onChange={e=>{setMode(e.target.value as "encode"|"decode");resetStatus();}} className="mt-2 block min-h-11 min-w-0 w-full rounded-lg border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900"><option value="encode">{t("entities.encode")}</option><option value="decode">{t("entities.decode")}</option></select></label><div className="mt-4 grid min-w-0 gap-4 md:grid-cols-2"><label className="min-w-0 font-medium">{t("entities.input")}<textarea value={input} maxLength={MAX_INPUT_LENGTH + 1} onChange={e=>{setInput(e.target.value);resetStatus();}} rows={10} className="mt-2 block min-h-11 min-w-0 w-full max-w-full rounded-lg border bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" /></label><label className="min-w-0 font-medium">{t("entities.output")}<textarea readOnly value={output} rows={10} className="mt-2 block min-h-11 min-w-0 w-full max-w-full rounded-lg border bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" /></label></div>{result.error && <p role="alert" className="mt-3 text-sm text-red-600">{result.error}</p>}{overLimit && <p role="alert" className="mt-3 text-sm text-red-600">{messages.limit}</p>}<div className="mt-3 flex flex-wrap gap-3"><button type="button" onClick={() => void copyOutput()} disabled={!output || overLimit || !!result.error} className="min-h-11 rounded-lg bg-blue-600 px-4 py-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 disabled:cursor-not-allowed disabled:opacity-50">{messages.copy}</button><button type="button" onClick={() => { setInput(""); resetStatus(); }} className="min-h-11 rounded-lg bg-gray-100 px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900">{messages.clear}</button>{status && <p role="status" aria-live="polite" className="self-center text-sm text-blue-600">{status === "copied" ? messages.copied : messages.clipboard}</p>}</div><p className="mt-3 text-sm text-gray-500 dark:text-gray-400">{t("entities.note")}</p></section><div className="mt-10"><RelatedTools currentPath="/html-entity-converter" /></div></main>;
}
export {};
