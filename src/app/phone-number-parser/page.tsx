"use client";
import { useState } from "react";

const T = {
  en: { title: "Phone Number Parser", input: "Phone number", region: "Default region", parse: "Parse", clear: "Clear", example: "Example", copy: "Copy international number", copied: "Copied.", copyFail: "Clipboard unavailable; select the number manually.", invalid: "The number format or length is invalid.", tooLong: "Phone number input is limited to 64 characters.", local: "A local number requires a selected default region.", extension: "Extensions are not supported; enter the base phone number only.", regionLabel: "Region", calling: "Calling code", national: "National number", international: "International format", localFormat: "Local format", warning: "Local parsing uses a limited built-in numbering table. It cannot confirm assignment or reachability.", language: "Language" },
  "zh-CN": { title: "电话号码解析", input: "电话号码", region: "默认地区", parse: "解析", clear: "清空", example: "示例", copy: "复制国际号码", copied: "已复制。", copyFail: "剪贴板不可用，请手动选择号码。", invalid: "号码格式或长度无效。", tooLong: "电话号码输入不能超过 64 个字符。", local: "本地号码需要选择默认地区。", extension: "不支持分机号；请仅输入基础电话号码。", regionLabel: "地区", calling: "国家/地区代码", national: "国内号码", international: "国际格式", localFormat: "本地格式", warning: "本地解析使用有限内置号码规则，不能确认号码已分配或可接通。", language: "语言" },
  "zh-TW": { title: "電話號碼解析", input: "電話號碼", region: "預設地區", parse: "解析", clear: "清除", example: "範例", copy: "複製國際號碼", copied: "已複製。", copyFail: "剪貼簿不可用，請手動選取號碼。", invalid: "號碼格式或長度無效。", tooLong: "電話號碼輸入不能超過 64 個字元。", local: "本地號碼需要選擇預設地區。", extension: "不支援分機號碼；請只輸入基本電話號碼。", regionLabel: "地區", calling: "國家/地區代碼", national: "國內號碼", international: "國際格式", localFormat: "本地格式", warning: "本機解析使用有限內建號碼規則，無法確認號碼已分配或可接通。", language: "語言" },
  ja: { title: "電話番号解析", input: "電話番号", region: "既定の地域", parse: "解析", clear: "クリア", example: "例", copy: "国際番号をコピー", copied: "コピーしました。", copyFail: "クリップボードを利用できません。番号を手動で選択してください。", invalid: "番号形式または長さが無効です。", tooLong: "電話番号は64文字以内で入力してください。", local: "国内番号には既定の地域が必要です。", extension: "内線番号には対応していません。基本の電話番号のみ入力してください。", regionLabel: "地域", calling: "国番号", national: "国内番号", international: "国際形式", localFormat: "国内形式", warning: "限定的な内蔵番号表で解析します。割り当てや接続可能性は確認できません。", language: "言語" },
  es: { title: "Analizador de teléfonos", input: "Número de teléfono", region: "Región predeterminada", parse: "Analizar", clear: "Borrar", example: "Ejemplo", copy: "Copiar número internacional", copied: "Copiado.", copyFail: "El portapapeles no está disponible; selecciona el número manualmente.", invalid: "El formato o la longitud no son válidos.", tooLong: "El número no puede superar 64 caracteres.", local: "Un número local requiere una región predeterminada.", extension: "No se admiten extensiones; introduce solo el número telefónico base.", regionLabel: "Región", calling: "Código de país", national: "Número nacional", international: "Formato internacional", localFormat: "Formato local", warning: "El análisis usa una tabla local limitada; no confirma asignación ni disponibilidad.", language: "Idioma" },
} as const;

type Country = { code: string; min: number; max: number; trunk: boolean; prefixes?: RegExp[] };
const COUNTRIES: Record<string, Country> = {
  US: { code: "1", min: 10, max: 10, trunk: false, prefixes: [/^[2-9]\d{2}[2-9]\d{6}$/] }, CA: { code: "1", min: 10, max: 10, trunk: false, prefixes: [/^[2-9]\d{2}[2-9]\d{6}$/] }, GB: { code: "44", min: 10, max: 10, trunk: true, prefixes: [/^(?:[12]|7)\d{9}$/] }, CN: { code: "86", min: 11, max: 11, trunk: true, prefixes: [/^1[3-9]\d{9}$/] }, JP: { code: "81", min: 9, max: 10, trunk: true }, DE: { code: "49", min: 7, max: 11, trunk: true }, FR: { code: "33", min: 9, max: 9, trunk: true, prefixes: [/^[1-9]\d{8}$/] }, ES: { code: "34", min: 9, max: 9, trunk: true, prefixes: [/^[6-9]\d{8}$/] }, AU: { code: "61", min: 9, max: 9, trunk: true }, IN: { code: "91", min: 10, max: 10, trunk: true, prefixes: [/^[6-9]\d{9}$/] }, NZ: { code: "64", min: 8, max: 10, trunk: true }, BR: { code: "55", min: 10, max: 11, trunk: true },
};

function parsePhone(input: string, region: string) {
  if (input.length > 64) throw Error("tooLong");
  if (/(?:;\s*ext(?:ension)?\.?\s*|ext(?:ension)?\.?\s*|x\s*|#\s*)\d+\s*$/i.test(input)) throw Error("extension");
  const opens = (input.match(/\(/g) || []).length;
  const closes = (input.match(/\)/g) || []).length;
  if (opens !== closes || opens > 1 || (opens && (input.indexOf("(") > input.indexOf(")") || /\(\s*\)/.test(input)))) throw Error("invalid");
  if (/[^0-9+()\s.-]/.test(input) || (input.match(/\+/g) || []).length > 1) throw Error("invalid");
  let value = input.trim().replace(/[()\s.-]/g, "");
  if (!value || (value.startsWith("+") && value.length === 1)) throw Error("invalid");
  let country = region;
  let national: string;
  let isInternational = false;
  if (value.startsWith("+") || value.startsWith("00")) {
    isInternational = true;
    const digits = value.startsWith("+") ? value.slice(1) : value.slice(2);
    const match = Object.entries(COUNTRIES).sort((a, b) => b[1].code.length - a[1].code.length).find(([, config]) => digits.startsWith(config.code));
    if (!match) throw Error("invalid");
    country = match[0];
    national = digits.slice(match[1].code.length);
  } else {
    const config = COUNTRIES[region];
    if (!config) throw Error("local");
    national = value;
    if (config.trunk && national.startsWith("0")) national = national.slice(1);
  }
  const code = COUNTRIES[country]?.code;
  if (isInternational && COUNTRIES[country]?.trunk && national.startsWith("0")) throw Error("invalid");
  const candidates = Object.entries(COUNTRIES).filter(([, item]) => item.code === code);
  const validCountries = candidates.filter(([, item]) => {
    const candidateNational = item.trunk && !isInternational && national.startsWith("0") ? national.slice(1) : national;
    return /^\d+$/.test(candidateNational) && candidateNational.length >= item.min && candidateNational.length <= item.max && (!item.prefixes || item.prefixes.some(prefix => prefix.test(candidateNational)));
  });
  if (!code || !validCountries.length) throw Error("invalid");
  const normalizedNational = isInternational ? national : (COUNTRIES[country].trunk && national.startsWith("0") ? national.slice(1) : national);
  const localFormat = country === "US" || country === "CA" ? `(${normalizedNational.slice(0, 3)}) ${normalizedNational.slice(3, 6)}-${normalizedNational.slice(6)}` : country === "GB" ? `0${normalizedNational}` : country === "FR" ? `0${normalizedNational[0]} ${normalizedNational.slice(1, 3)} ${normalizedNational.slice(3, 5)} ${normalizedNational.slice(5, 7)} ${normalizedNational.slice(7)}` : country === "ES" ? `${normalizedNational.slice(0, 3)} ${normalizedNational.slice(3, 6)} ${normalizedNational.slice(6)}` : country === "CN" ? `${normalizedNational.slice(0, 3)} ${normalizedNational.slice(3, 7)} ${normalizedNational.slice(7)}` : `${COUNTRIES[country].trunk ? "0" : ""}${normalizedNational}`;
  return { region: isInternational && validCountries.length > 1 ? validCountries.map(([key]) => key).join("/") : (isInternational ? validCountries[0][0] : country), callingCode: code, national: normalizedNational, international: `+${code}${normalizedNational}`, nationalDisplay: `+${code} ${normalizedNational}`, localFormat };
}

type ParsedPhone = ReturnType<typeof parsePhone>;
export default function Page() {
  const [lang, setLang] = useState<keyof typeof T>("en");
  const [value, setValue] = useState("");
  const [region, setRegion] = useState("US");
  const [result, setResult] = useState<ParsedPhone | null>(null);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const t = T[lang];
  const copy = async () => {
    if (!result || !navigator.clipboard?.writeText) { setStatus(t.copyFail); return; }
    try { await navigator.clipboard.writeText(result.international); setStatus(t.copied); } catch { setStatus(t.copyFail); }
  };
  return <main className="mx-auto max-w-3xl px-4 py-10"><div className="flex flex-wrap items-start justify-between gap-3"><h1 className="text-3xl font-bold">{t.title}</h1><select aria-label={t.language} value={lang} onChange={e => setLang(e.target.value as keyof typeof T)} className="min-h-11 min-w-0 max-w-full rounded border bg-transparent px-2 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 sm:ml-auto"><option value="en">English</option><option value="zh-CN">简体中文</option><option value="zh-TW">繁體中文</option><option value="ja">日本語</option><option value="es">Español</option></select></div><section className="mt-6 space-y-4 rounded-xl border p-5"><label className="block">{t.input}<input value={value} maxLength={64} onChange={e => { setValue(e.target.value); setResult(null); setError(""); setStatus(""); }} className="mt-2 block min-h-11 w-full min-w-0 rounded border bg-transparent p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" /></label>{value.length > 0 && <p className="text-xs text-gray-500">{value.length}/64</p>}<label className="block">{t.region}<select value={region} onChange={e => { setRegion(e.target.value); setResult(null); setError(""); setStatus(""); }} className="mt-2 block min-h-11 max-w-full rounded border bg-transparent p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900">{Object.keys(COUNTRIES).map(country => <option key={country} value={country}>{country}</option>)}</select></label><div className="flex flex-wrap gap-2"><button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" onClick={() => { try { setResult(parsePhone(value, region)); setError(""); } catch (reason) { setResult(null); setError(reason instanceof Error && ["local", "extension", "tooLong"].includes(reason.message) ? reason.message : "invalid"); } }}>{t.parse}</button><button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" onClick={() => { setValue("+1 (415) 555-2671"); setResult(null); setError(""); setStatus(""); }}>{t.example}</button><button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" onClick={() => { setValue(""); setResult(null); setError(""); setStatus(""); }}>{t.clear}</button><button type="button" disabled={!result} className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 disabled:opacity-50" onClick={() => void copy()}>{t.copy}</button></div>{error && <p role="alert">{error === "local" ? t.local : error === "extension" ? t.extension : error === "tooLong" ? t.tooLong : t.invalid}</p>}{result && <dl className="grid gap-2 sm:grid-cols-2"><dt>{t.regionLabel}</dt><dd>{result.region}</dd><dt>{t.calling}</dt><dd>+{result.callingCode}</dd><dt>{t.national}</dt><dd>{result.national}</dd><dt>{t.international}</dt><dd className="min-w-0 break-all font-mono">{result.nationalDisplay}</dd><dt>{t.localFormat}</dt><dd className="min-w-0 break-all font-mono">{result.localFormat}</dd></dl>}{status && <p role="status">{status}</p>}<p className="text-sm text-gray-600 dark:text-gray-400">{t.warning}</p></section></main>;
}

