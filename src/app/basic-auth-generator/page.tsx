"use client";
import { useRef, useState } from "react";

const T = {
  en: { title: "Basic Auth Generator", username: "Username", password: "Password", header: "Authorization header", credentials: "Encoded credentials", generate: "Generate", copyHeader: "Copy header", copyCredentials: "Copy credentials", clear: "Clear", copied: "Copied.", copyFail: "Clipboard unavailable; select the value manually.", invalid: "Invalid credentials: username cannot contain a colon or control characters.", empty: "Enter a username or password.", note: "Basic Auth only Base64-encodes credentials; it does not encrypt them. Use HTTPS. Credentials stay in this browser.", language: "Language" },
  "zh-CN": { title: "Basic Auth 生成器", username: "用户名", password: "密码", header: "Authorization 请求头", credentials: "编码后的凭据", generate: "生成", copyHeader: "复制请求头", copyCredentials: "复制凭据", clear: "清空", copied: "已复制。", copyFail: "剪贴板不可用，请手动选择内容。", invalid: "凭据无效：用户名不能包含冒号或控制字符。", empty: "请输入用户名或密码。", note: "Basic Auth 仅对凭据进行 Base64 编码，不会加密。请使用 HTTPS。凭据仅在此浏览器处理。", language: "语言" },
  "zh-TW": { title: "Basic Auth 產生器", username: "使用者名稱", password: "密碼", header: "Authorization 標頭", credentials: "編碼後的憑據", generate: "產生", copyHeader: "複製標頭", copyCredentials: "複製憑據", clear: "清除", copied: "已複製。", copyFail: "剪貼簿不可用，請手動選取內容。", invalid: "憑據無效：使用者名稱不能包含冒號或控制字元。", empty: "請輸入使用者名稱或密碼。", note: "Basic Auth 僅以 Base64 編碼憑據，不會加密。請使用 HTTPS。憑據僅在此瀏覽器處理。", language: "語言" },
  ja: { title: "Basic Auth 生成", username: "ユーザー名", password: "パスワード", header: "Authorization ヘッダー", credentials: "エンコードされた資格情報", generate: "生成", copyHeader: "ヘッダーをコピー", copyCredentials: "資格情報をコピー", clear: "クリア", copied: "コピーしました。", copyFail: "クリップボードを利用できません。値を手動で選択してください。", invalid: "資格情報が無効です。ユーザー名にコロンや制御文字は使えません。", empty: "ユーザー名またはパスワードを入力してください。", note: "Basic Auth は資格情報を Base64 化するだけで暗号化しません。HTTPS を使用してください。資格情報はこのブラウザー内で処理されます。", language: "言語" },
  es: { title: "Generador Basic Auth", username: "Usuario", password: "Contraseña", header: "Cabecera Authorization", credentials: "Credenciales codificadas", generate: "Generar", copyHeader: "Copiar cabecera", copyCredentials: "Copiar credenciales", clear: "Borrar", copied: "Copiado.", copyFail: "El portapapeles no está disponible; selecciona el valor manualmente.", invalid: "Credenciales no válidas: el usuario no puede contener dos puntos ni caracteres de control.", empty: "Introduce un usuario o una contraseña.", note: "Basic Auth solo codifica credenciales en Base64; no las cifra. Usa HTTPS. Las credenciales permanecen en este navegador.", language: "Idioma" },
} as const;

function basicHeader(username: string, password: string): string {
  if (/[\u0000-\u001F\u007F-\u009F]/.test(username + password) || username.includes(":")) throw Error("invalid");
  if (!username && !password) throw Error("empty");
  const bytes = new TextEncoder().encode(`${username}:${password}`);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return `Basic ${btoa(binary)}`;
}

export default function Page() {
  const [lang, setLang] = useState<keyof typeof T>("en");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const copyRequest = useRef(0);
  const t = T[lang];
  const invalidUsername = /[\u0000-\u001F\u007F-\u009F]/.test(username) || username.includes(":");
  const invalidPassword = /[\u0000-\u001F\u007F-\u009F]/.test(password);
  const copy = async (value: string) => {
    const request = ++copyRequest.current;
    setMessage("");
    if (!value || !navigator.clipboard?.writeText) { setMessage(t.copyFail); return; }
    try {
      await navigator.clipboard.writeText(value);
      if (request === copyRequest.current) setMessage(t.copied);
    } catch {
      if (request === copyRequest.current) setMessage(t.copyFail);
    }
  };
  return <main className="mx-auto max-w-3xl px-4 py-10"><div className="flex flex-wrap items-start justify-between gap-3"><h1 className="min-w-0 text-3xl font-bold">{t.title}</h1><select aria-label={t.language} value={lang} onChange={e => { copyRequest.current++; setLang(e.target.value as keyof typeof T); setMessage(""); }} className="min-h-11 min-w-0 max-w-full rounded border bg-transparent px-2 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 sm:ml-auto"><option value="en">English</option><option value="zh-CN">简体中文</option><option value="zh-TW">繁體中文</option><option value="ja">日本語</option><option value="es">Español</option></select></div><p className="mt-2 text-gray-600 dark:text-gray-300">{t.note}</p><section className="mt-6 space-y-4 rounded-xl border p-5"><label className="block">{t.username}<input aria-invalid={!!error && invalidUsername} aria-describedby={error && invalidUsername ? "basic-auth-error" : undefined} autoComplete="off" value={username} onChange={e => { copyRequest.current++; setUsername(e.target.value); setResult(""); setError(""); setMessage(""); }} className="mt-2 block min-h-11 min-w-0 w-full rounded border bg-transparent p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" /></label><label className="block">{t.password}<input aria-invalid={!!error && invalidPassword} aria-describedby={error && invalidPassword ? "basic-auth-error" : undefined} type="password" autoComplete="new-password" value={password} onChange={e => { copyRequest.current++; setPassword(e.target.value); setResult(""); setError(""); setMessage(""); }} className="mt-2 block min-h-11 min-w-0 w-full rounded border bg-transparent p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" /></label><div className="flex flex-wrap gap-2"><button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" onClick={() => { copyRequest.current++; try { setResult(basicHeader(username, password)); setError(""); setMessage(""); } catch (reason) { setResult(""); setMessage(""); setError(reason instanceof Error && reason.message === "empty" ? t.empty : t.invalid); } }}>{t.generate}</button><button type="button" disabled={!result} className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 disabled:opacity-50" onClick={() => void copy(result)}>{t.copyHeader}</button><button type="button" disabled={!result} className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 disabled:opacity-50" onClick={() => void copy(result.replace(/^Basic /, ""))}>{t.copyCredentials}</button><button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" onClick={() => { copyRequest.current++; setUsername(""); setPassword(""); setResult(""); setError(""); setMessage(""); }}>{t.clear}</button></div>{error && <p id="basic-auth-error" role="alert" className="text-red-600 dark:text-red-400">{error}</p>}<label className="block">{t.header}<textarea readOnly value={result} rows={2} className="mt-2 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800" /></label>{result && <label className="block">{t.credentials}<textarea readOnly value={result.replace(/^Basic /, "")} rows={2} className="mt-2 block min-w-0 w-full rounded border bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800" /></label>}{message && <p role="status" aria-live="polite" className="text-violet-600 dark:text-violet-400">{message}</p>}</section></main>;
}
