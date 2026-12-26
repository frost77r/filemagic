"use client";
import { useEffect, useRef, useState } from "react";

const W = {
  en: { title: "IBAN Validator", input: "IBAN", check: "Validate", clear: "Clear", example: "Example", copy: "Copy normalized IBAN", copied: "Copied.", copyFail: "Clipboard unavailable; select the normalized IBAN manually.", empty: "Enter an IBAN.", tooLong: "The input is too long to validate safely.", invalid: "The format, country length, or MOD-97 checksum is invalid.", valid: "The checksum and country length are valid. This does not confirm that an account exists or can receive funds.", unknown: "This IBAN country is unknown or unsupported.", details: "Normalized details", country: "Country", checkDigits: "Check digits", bban: "BBAN", language: "Language", note: "Validation is local: it checks structure, country length, and MOD-97 only. No bank or account lookup is performed." },
  "zh-CN": { title: "IBAN 校验器", input: "IBAN", check: "校验", clear: "清空", example: "示例", copy: "复制规范 IBAN", copied: "已复制。", copyFail: "剪贴板不可用，请手动选择规范 IBAN。", empty: "请输入 IBAN。", tooLong: "输入过长，无法安全校验。", invalid: "格式、国家长度或 MOD-97 校验和无效。", valid: "校验和与国家长度有效；不代表账户存在或可以收款。", unknown: "不支持或未知的 IBAN 国家。", details: "规范化详情", country: "国家", checkDigits: "校验位", bban: "BBAN", language: "语言", note: "本地校验仅检查结构、国家长度和 MOD-97，不查询银行或账户。" },
  "zh-TW": { title: "IBAN 驗證器", input: "IBAN", check: "驗證", clear: "清除", example: "範例", copy: "複製標準 IBAN", copied: "已複製。", copyFail: "剪貼簿不可用，請手動選取標準 IBAN。", empty: "請輸入 IBAN。", tooLong: "輸入過長，無法安全驗證。", invalid: "格式、國家長度或 MOD-97 檢查碼無效。", valid: "檢查碼與國家長度有效；不代表帳戶存在或可以收款。", unknown: "不支援或未知的 IBAN 國家。", details: "標準化詳細資料", country: "國家", checkDigits: "檢查碼", bban: "BBAN", language: "語言", note: "本機驗證僅檢查結構、國家長度和 MOD-97，不查詢銀行或帳戶。" },
  ja: { title: "IBAN 検証", input: "IBAN", check: "検証", clear: "クリア", example: "例", copy: "正規化 IBAN をコピー", copied: "コピーしました。", copyFail: "クリップボードを利用できません。正規化 IBAN を手動で選択してください。", empty: "IBAN を入力してください。", tooLong: "入力が長すぎるため、安全に検証できません。", invalid: "形式、国別長または MOD-97 チェックサムが無効です。", valid: "チェックサムと国別長は有効です。口座の存在や受取可否は確認しません。", unknown: "未対応または不明な IBAN 国です。", details: "正規化の詳細", country: "国", checkDigits: "チェック桁", bban: "BBAN", language: "言語", note: "ローカルで構造、国別長、MOD-97 のみを検証します。銀行や口座には照会しません。" },
  es: { title: "Validador IBAN", input: "IBAN", check: "Validar", clear: "Borrar", example: "Ejemplo", copy: "Copiar IBAN normalizado", copied: "Copiado.", copyFail: "El portapapeles no está disponible; selecciona el IBAN normalizado manualmente.", empty: "Introduce un IBAN.", tooLong: "La entrada es demasiado larga para validarla de forma segura.", invalid: "El formato, la longitud del país o la suma MOD-97 no son válidos.", valid: "La suma y la longitud del país son válidas. No confirma que exista una cuenta ni que pueda recibir fondos.", unknown: "País IBAN desconocido o no compatible.", details: "Detalles normalizados", country: "País", checkDigits: "Dígitos de control", bban: "BBAN", language: "Idioma", note: "La validación es local: solo comprueba estructura, longitud del país y MOD-97. No consulta bancos ni cuentas." },
} as const;

const LEN: Record<string, number> = { AL: 28, AD: 24, AT: 20, AZ: 28, BH: 22, BE: 16, BA: 20, BR: 29, BG: 22, CR: 22, HR: 21, CY: 28, CZ: 24, DK: 18, DO: 28, EE: 20, FO: 18, FI: 18, FR: 27, GE: 22, DE: 22, GI: 23, GR: 27, GL: 18, GT: 28, HU: 28, IS: 26, IE: 22, IL: 23, IT: 27, JO: 30, KZ: 20, KW: 30, LV: 21, LB: 28, LI: 21, LT: 20, LU: 20, MK: 19, MT: 31, MR: 27, MU: 30, MC: 27, MD: 24, ME: 22, NL: 18, NO: 15, PK: 24, PS: 29, PL: 28, PT: 25, QA: 29, RO: 24, SM: 27, SA: 24, RS: 22, SK: 24, SI: 19, ES: 24, SE: 24, CH: 21, TN: 24, TR: 26, AE: 23, GB: 22, VA: 22 };

type IbanResult = { ok: boolean; empty?: boolean; tooLong?: boolean; unknown?: boolean; iban: string; country?: string; check?: string; bban?: string };
function validateIban(input: string): IbanResult {
  if (input.length > 512) return { ok: false, tooLong: true, iban: "" };
  const compact = input.replace(/\s/g, "");
  // Uppercasing Unicode can turn non-ASCII characters (for example, long s) into
  // ASCII IBAN letters and incorrectly accept input the IBAN format forbids.
  if (!/^[A-Za-z0-9]*$/.test(compact)) return { ok: false, iban: compact };
  const iban = compact.toUpperCase();
  if (!iban) return { ok: false, empty: true, iban };
  const country = iban.slice(0, 2);
  const expectedLength = LEN[country];
  if (!expectedLength) return { ok: false, unknown: true, iban };
  if (iban.length !== expectedLength || !/^[A-Z]{2}[0-9]{2}[A-Z0-9]+$/.test(iban)) return { ok: false, iban };
  let remainder = 0;
  for (const char of iban.slice(4) + iban.slice(0, 4)) {
    const digits = char >= "A" ? String(char.charCodeAt(0) - 55) : char;
    for (const digit of digits) remainder = (remainder * 10 + Number(digit)) % 97;
  }
  return { ok: remainder === 1, iban, country, check: iban.slice(2, 4), bban: iban.slice(4) };
}

export default function Page() {
  const [lang, setLang] = useState<keyof typeof W>("en");
  const [value, setValue] = useState("");
  const [result, setResult] = useState<IbanResult | null>(null);
  const [message, setMessage] = useState("");
  const copyRequest = useRef(0);
  useEffect(() => () => { copyRequest.current++; }, []);
  const t = W[lang];
  const normalized = result?.iban.match(/.{1,4}/g)?.join(" ") || "";
  const copy = async () => {
    if (!normalized || !navigator.clipboard?.writeText) { setMessage(t.copyFail); return; }
    const request = ++copyRequest.current;
    setMessage("");
    try {
      await navigator.clipboard.writeText(normalized);
      if (request === copyRequest.current) setMessage(t.copied);
    } catch {
      if (request === copyRequest.current) setMessage(t.copyFail);
    }
  };
  return <main className="mx-auto max-w-3xl px-4 py-10"><div className="flex flex-wrap items-start justify-between gap-3"><h1 className="min-w-0 text-3xl font-bold">{t.title}</h1><select aria-label={t.language} value={lang} onChange={e => { copyRequest.current++; setLang(e.target.value as keyof typeof W); setMessage(""); }} className="min-h-11 min-w-0 max-w-full rounded border bg-transparent p-3 sm:ml-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900"><option value="en">English</option><option value="zh-CN">简体中文</option><option value="zh-TW">繁體中文</option><option value="ja">日本語</option><option value="es">Español</option></select></div><p className="mt-2 text-gray-600 dark:text-gray-300">{t.note}</p><section className="mt-6 space-y-4 rounded-xl border p-5"><label className="block">{t.input}<input value={value} maxLength={512} onChange={e => { copyRequest.current++; setValue(e.target.value); setResult(null); setMessage(""); }} aria-invalid={result && !result.ok ? true : undefined} aria-describedby={result && !result.ok ? "iban-validation-message" : undefined} autoCapitalize="characters" autoComplete="off" spellCheck={false} className="mt-2 block min-h-11 w-full min-w-0 rounded border bg-transparent p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900" /></label><div className="flex flex-wrap gap-2"><button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900" onClick={() => { copyRequest.current++; setResult(validateIban(value)); setMessage(""); }}>{t.check}</button><button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900" onClick={() => { copyRequest.current++; setValue("GB82 WEST 1234 5698 7654 32"); setResult(null); setMessage(""); }}>{t.example}</button><button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900" onClick={() => { copyRequest.current++; setValue(""); setResult(null); setMessage(""); }}>{t.clear}</button><button type="button" disabled={!result?.iban} className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 disabled:opacity-50" onClick={() => void copy()}>{t.copy}</button></div>{result && <div id="iban-validation-message" role={result.ok ? "status" : "alert"} className="break-words">{result.empty ? t.empty : result.tooLong ? t.tooLong : result.unknown ? t.unknown : result.ok ? t.valid : t.invalid}{result.country && <dl className="mt-3 grid min-w-0 gap-2 sm:grid-cols-[max-content_minmax(0,1fr)]"><dt>{t.country}</dt><dd>{result.country}</dd><dt>{t.checkDigits}</dt><dd>{result.check}</dd><dt>{t.bban}</dt><dd className="min-w-0 break-all font-mono">{result.bban}</dd></dl>}</div>}{message && <p role="status">{message}</p>}</section></main>;
}
