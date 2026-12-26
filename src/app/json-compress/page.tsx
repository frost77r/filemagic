"use client";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import { useRef, useState } from "react";

const strings = {
  en: { title:"JSON Compressor", sub:"Minify or format JSON locally without changing its data.", input:"JSON input", output:"Output", compress:"Compress", pretty:"Format", validate:"Validate", example:"Load example", clear:"Clear", copy:"Copy output", download:"Download JSON", downloaded:"JSON downloaded.", downloadFail:"Download was not available in this browser.", empty:"Enter JSON first.", invalid:"Invalid JSON: ", tooLong:"Input is limited to 200,000 characters.", tooLarge:"The formatted JSON output is too large to display safely.", nonFinite:"A number is outside JavaScript's finite range and cannot be preserved safely.", unsafeNumber:"A number cannot be represented precisely by JavaScript and cannot be preserved safely.", valid:"JSON is valid.", copied:"Output copied.", copyFail:"Clipboard unavailable; select the output and copy it manually.", chars:"characters", saved:"size change", ratio:"change rate", hint:"JSON does not allow comments, trailing commas, NaN, or Infinity." },
  zh: { title:"JSON 压缩器", sub:"在本地压缩或格式化 JSON，不改变其中的数据。", input:"JSON 输入", output:"输出", compress:"压缩", pretty:"格式化", validate:"校验", example:"加载示例", clear:"清空", copy:"复制输出", download:"下载 JSON", downloaded:"JSON 已下载。", downloadFail:"此浏览器无法下载文件。", empty:"请先输入 JSON。", invalid:"JSON 无效：", tooLong:"输入限制为 200,000 个字符。", tooLarge:"格式化后的 JSON 输出过大，无法安全显示。", nonFinite:"数字超出 JavaScript 有限数值范围，无法安全保留。", unsafeNumber:"数字超出 JavaScript 的安全整数范围，无法安全保留。", valid:"JSON 有效。", copied:"输出已复制。", copyFail:"剪贴板不可用，请手动选择输出复制。", chars:"字符", saved:"大小变化", ratio:"变化率", hint:"JSON 不支持注释、尾逗号、NaN 或 Infinity。" },
  ja: { title:"JSON 圧縮", sub:"データを変えずに JSON をローカルで圧縮・整形します。", input:"JSON 入力", output:"出力", compress:"圧縮", pretty:"整形", validate:"検証", example:"例を読み込む", clear:"クリア", copy:"出力をコピー", download:"JSON をダウンロード", downloaded:"JSON をダウンロードしました。", downloadFail:"このブラウザーではダウンロードできませんでした。", empty:"JSON を入力してください。", invalid:"無効な JSON: ", tooLong:"入力は 200,000 文字までです。", tooLarge:"整形後の JSON が大きすぎるため、安全に表示できません。", nonFinite:"数値が JavaScript の有限範囲を超えており、安全に保持できません。", unsafeNumber:"数値を JavaScript で正確に表現できないため、安全に保持できません。", valid:"JSON は有効です。", copied:"出力をコピーしました。", copyFail:"クリップボードを利用できません。出力を手動でコピーしてください。", chars:"文字", saved:"サイズ変化", ratio:"変化率", hint:"JSON はコメント、末尾カンマ、NaN、Infinity を許可しません。" },
  ko: { title:"JSON 압축기", sub:"데이터를 바꾸지 않고 브라우저에서 JSON을 압축하거나 형식화합니다.", input:"JSON 입력", output:"출력", compress:"압축", pretty:"형식화", validate:"검증", example:"예제 불러오기", clear:"지우기", copy:"출력 복사", download:"JSON 다운로드", downloaded:"JSON을 다운로드했습니다.", downloadFail:"이 브라우저에서는 다운로드할 수 없습니다.", empty:"JSON을 먼저 입력하세요.", invalid:"잘못된 JSON: ", tooLong:"입력은 200,000자로 제한됩니다.", tooLarge:"형식화된 JSON 출력이 너무 커서 안전하게 표시할 수 없습니다.", nonFinite:"숫자가 JavaScript의 유한 범위를 벗어나 안전하게 보존할 수 없습니다.", unsafeNumber:"숫자가 JavaScript의 안전한 정수 범위를 벗어나 안전하게 보존할 수 없습니다.", valid:"JSON이 유효합니다.", copied:"출력을 복사했습니다.", copyFail:"클립보드를 사용할 수 없습니다. 출력을 직접 선택해 복사하세요.", chars:"자", saved:"크기 변화", ratio:"변화율", hint:"JSON은 주석, 후행 쉼표, NaN, Infinity를 허용하지 않습니다." },
  es: { title:"Compresor JSON", sub:"Minifica o formatea JSON localmente sin cambiar sus datos.", input:"Entrada JSON", output:"Salida", compress:"Comprimir", pretty:"Formatear", validate:"Validar", example:"Cargar ejemplo", clear:"Borrar", copy:"Copiar salida", download:"Descargar JSON", downloaded:"JSON descargado.", downloadFail:"La descarga no está disponible en este navegador.", empty:"Introduce JSON primero.", invalid:"JSON no válido: ", tooLong:"La entrada está limitada a 200.000 caracteres.", tooLarge:"La salida JSON formateada es demasiado grande para mostrarla de forma segura.", nonFinite:"El número supera el rango finito de JavaScript y no puede conservarse con seguridad.", unsafeNumber:"El número supera el rango de enteros seguros de JavaScript y no puede conservarse con seguridad.", valid:"El JSON es válido.", copied:"Salida copiada.", copyFail:"El portapapeles no está disponible; selecciona y copia la salida manualmente.", chars:"caracteres", saved:"cambio de tamaño", ratio:"tasa de cambio", hint:"JSON no permite comentarios, comas finales, NaN ni Infinity." },
} as const;
const example = '{\n  "name": "FileMagic",\n  "items": [1, 2, 3],\n  "active": true\n}';
function canonicalDecimal(value: string) {
  const match = /^(-?)(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(value);
  if (!match) return null;
  const sign = match[1];
  const fraction = match[3] || "";
  let digits = `${match[2]}${fraction}`.replace(/^0+/, "");
  if (!digits) return "0";
  let exponent = Number(match[4] || 0) - fraction.length;
  while (digits.endsWith("0")) { digits = digits.slice(0, -1); exponent += 1; }
  return `${sign}${digits}e${exponent}`;
}
function rejectRoundedNumbers(source: string) {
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
        if (!Number.isFinite(parsed)) throw new Error("NONFINITE");
        if (Object.is(parsed, -0)) throw new Error("UNSAFENUMBER");
        if (canonicalDecimal(token) !== canonicalDecimal(String(parsed))) throw new Error("UNSAFENUMBER");
        i += token.length - 1;
      }
    }
  }
}
function inspectJson(value: unknown) {
  const seen = new Set<object>();
  let nodes = 0;
  let estimatedLength = 0;
  const addLength = (length: number) => {
    estimatedLength += length;
    if (estimatedLength > 1_000_000) throw new Error("LIMIT");
  };
  const walk = (item: unknown, depth: number) => {
    nodes += 1;
    if (nodes > 100000 || depth > 100) throw new Error("LIMIT");
    // Estimate the pretty-printed output before JSON.stringify allocates it.
    addLength(4 + depth * 2);
    if (item === null) { addLength(4); return; }
    if (typeof item === "boolean") { addLength(item ? 4 : 5); return; }
    if (typeof item === "number") { if (!Number.isFinite(item)) throw new Error("NONFINITE"); if (Number.isInteger(item) && !Number.isSafeInteger(item)) throw new Error("UNSAFENUMBER"); addLength(String(item).length); return; }
    if (typeof item === "string") { addLength(JSON.stringify(item).length); return; }
    if (typeof item !== "object") throw new Error("LIMIT");
    if (seen.has(item)) throw new Error("LIMIT");
    seen.add(item);
    if (Array.isArray(item) && item.length > 10000) throw new Error("LIMIT");
    if (!Array.isArray(item) && Object.keys(item).length > 10000) throw new Error("LIMIT");
    if (!Array.isArray(item)) {
      for (const key of Object.keys(item)) addLength(JSON.stringify(key).length + 1);
    }
    Object.values(item).forEach((child) => walk(child, depth + 1));
    seen.delete(item);
  };
  walk(value, 0);
}
export default function JsonCompress() {
  const { locale } = useI18n(); const t = strings[locale] || strings.en;
  const [input, setInput] = useState(""); const [output, setOutput] = useState(""); const [error, setError] = useState(""); const [notice, setNotice] = useState(""); const [originalLength, setOriginalLength] = useState<number | null>(null);
  const requestId = useRef(0);
  const invalidate = () => { requestId.current += 1; setOutput(""); setError(""); setNotice(""); setOriginalLength(null); };
  const parseInput = () => { if (!input.trim()) throw new Error(t.empty); if (input.length > 200000) throw new Error(t.tooLong); try { rejectRoundedNumbers(input); const value = JSON.parse(input) as unknown; inspectJson(value); return value; } catch (e) { if (e instanceof Error && e.message === "LIMIT") throw new Error(t.tooLarge); if (e instanceof Error && e.message.startsWith(t.invalid)) throw e; if (e instanceof SyntaxError) throw new Error(`${t.invalid}${e.message}`); throw e; } };
  const process = (pretty: boolean) => { setError(""); setNotice(""); setOutput(""); setOriginalLength(null); try { const value = parseInput(); const text = JSON.stringify(value, null, pretty ? 2 : undefined); if (text.length > 1000000) throw new Error(t.tooLarge); setOutput(text); setOriginalLength(input.length); } catch (e) { setError(e instanceof Error ? e.message === "NONFINITE" ? t.nonFinite : e.message === "UNSAFENUMBER" ? t.unsafeNumber : e.message : t.invalid); } };
  const validate = () => { setError(""); setNotice(""); try { const value = parseInput(); const text = JSON.stringify(value, null, 2); if (text.length > 1000000) throw new Error(t.tooLarge); setNotice(t.valid); } catch (e) { setError(e instanceof Error ? e.message === "NONFINITE" ? t.nonFinite : e.message === "UNSAFENUMBER" ? t.unsafeNumber : e.message : t.invalid); } };
  const copy = async () => { if (!output) return; const id = ++requestId.current; setNotice(""); try { if (!navigator.clipboard?.writeText) throw new Error(); await navigator.clipboard.writeText(output); if (id === requestId.current) setNotice(t.copied); } catch { if (id === requestId.current) setNotice(t.copyFail); } };
  const download = () => { if (!output) return; try { const blob = new Blob([output], { type: "application/json;charset=utf-8" }); const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = "converted.json"; document.body.appendChild(link); link.click(); link.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 1000); setNotice(t.downloaded); } catch { setNotice(t.downloadFail); } };
  const delta = originalLength === null ? null : output.length - originalLength;
  const ratio = originalLength && originalLength > 0 ? ((originalLength - output.length) / originalLength * 100).toFixed(1) : null;
  return <main className="container mx-auto max-w-6xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t.title}</h1><p className="text-lg text-gray-600 dark:text-gray-400">{t.sub}</p><PrivacyBadge localProcessing /></header><section className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"><div className="grid min-w-0 gap-5 md:grid-cols-2"><label className="min-w-0 font-semibold">{t.input}<textarea aria-invalid={!!error} aria-describedby={error ? "json-compress-error" : undefined} value={input} onChange={(e)=>{setInput(e.target.value);invalidate();}} spellCheck={false} rows={16} className="min-h-11 min-w-0 mt-2 block w-full max-w-full rounded-xl border bg-gray-50 p-4 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-gray-800 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900" /></label><label className="min-w-0 font-semibold">{t.output}<textarea readOnly value={output} rows={16} className="min-h-11 min-w-0 mt-2 block w-full max-w-full rounded-xl border bg-gray-50 p-4 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-gray-800 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900" /></label></div><div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={()=>process(false)} className="min-h-11 rounded-full bg-blue-600 px-5 py-3 font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900">{t.compress}</button><button type="button" onClick={()=>process(true)} className="min-h-11 rounded-full bg-blue-100 px-5 py-3 font-semibold text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-blue-950/40 dark:text-blue-300 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900">{t.pretty}</button><button type="button" onClick={validate} className="min-h-11 rounded-full bg-gray-100 px-5 py-3 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900">{t.validate}</button><button type="button" onClick={()=>{setInput(example);invalidate();}} className="min-h-11 rounded-full bg-gray-100 px-5 py-3 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900">{t.example}</button><button type="button" onClick={()=>{setInput("");invalidate();}} className="min-h-11 rounded-full bg-gray-100 px-5 py-3 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900">{t.clear}</button><button type="button" onClick={copy} disabled={!output} className="min-h-11 rounded-full bg-gray-100 px-5 py-3 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:opacity-50 dark:bg-gray-800 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900">{t.copy}</button><button type="button" onClick={download} disabled={!output} className="min-h-11 rounded-full bg-gray-100 px-5 py-3 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:opacity-50 dark:bg-gray-800 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900">{t.download}</button></div>{error&&<p id="json-compress-error" role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-red-700 dark:bg-red-950/30 dark:text-red-300">{error}</p>}{notice&&<p role="status" className="mt-4 rounded-xl bg-green-50 p-3 text-green-700 dark:bg-green-950/30 dark:text-green-300">{notice}</p>}{originalLength!==null&&<p className="mt-4 text-sm text-gray-600 dark:text-gray-400">{originalLength} {t.chars} → {output.length} {t.chars} ({delta!>=0?"+":""}{delta} {t.saved}; {ratio ?? "0.0"}% {t.ratio})</p>}<p className="mt-4 text-sm text-gray-500 dark:text-gray-400">{t.hint}</p></section></main>;
}
