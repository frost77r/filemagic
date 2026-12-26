"use client";

import { parse } from "yaml";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import { useState } from "react";

const strings = {
  en: { title: "YAML Viewer", sub: "Parse YAML locally and inspect its JSON representation.", input: "YAML input", output: "Parsed output", view: "View", validate: "Validate", example: "Load example", clear: "Clear", copy: "Copy output", download: "Download JSON", empty: "Enter YAML first.", invalid: "YAML could not be parsed: ", tooLong: "Input is limited to 200,000 characters.", tooLarge: "The converted JSON output is too large to display safely.", nonJson: "This YAML contains values that cannot be represented faithfully as JSON.", valid: "YAML is valid.", copied: "Output copied.", copyFail: "Clipboard unavailable; select and copy the output manually.", downloadFail: "Download unavailable in this browser.", downloaded: "JSON downloaded.", type: "Top-level type", stats: "Statistics", keys: "keys", items: "items", hint: "YAML types such as dates, aliases, anchors, and custom tags follow the parser's local conversion rules. No YAML content is executed." },
  zh: { title: "YAML 查看器", sub: "在本地解析 YAML 并查看其 JSON 表示。", input: "YAML 输入", output: "解析结果", view: "查看", validate: "校验", example: "加载示例", clear: "清空", copy: "复制输出", download: "下载 JSON", empty: "请先输入 YAML。", invalid: "YAML 无法解析：", tooLong: "输入限制为 200,000 个字符。", tooLarge: "转换后的 JSON 输出过大，无法安全显示。", nonJson: "此 YAML 包含无法忠实表示为 JSON 的值。", valid: "YAML 有效。", copied: "输出已复制。", copyFail: "剪贴板不可用，请手动选择并复制输出。", downloadFail: "浏览器不支持下载。", downloaded: "JSON 已下载。", type: "顶层类型", stats: "统计", keys: "键", items: "项", hint: "日期、别名、锚点和自定义标签等 YAML 类型遵循本地解析器的转换规则，不会执行 YAML 内容。" },
  ja: { title: "YAML ビューア", sub: "YAML をローカルで解析し、JSON 表現を確認します。", input: "YAML 入力", output: "解析結果", view: "表示", validate: "検証", example: "例を読み込む", clear: "クリア", copy: "出力をコピー", download: "JSON をダウンロード", empty: "YAML を入力してください。", invalid: "無効な YAML: ", tooLong: "入力は 200,000 文字までです。", tooLarge: "変換後の JSON が大きすぎるため、安全に表示できません。", nonJson: "JSON として忠実に表現できない値が YAML に含まれています。", valid: "YAML は有効です。", copied: "出力をコピーしました。", copyFail: "クリップボードを利用できません。出力を手動でコピーしてください。", downloadFail: "このブラウザではダウンロードできません。", downloaded: "JSON をダウンロードしました。", type: "トップレベルの型", stats: "統計", keys: "キー", items: "項目", hint: "日付、エイリアス、アンカー、カスタムタグなどはローカルパーサーの変換規則に従います。内容は実行されません。" },
  ko: { title: "YAML 뷰어", sub: "YAML을 로컬에서 구문 분석하고 JSON 표현을 확인합니다.", input: "YAML 입력", output: "구문 분석 결과", view: "보기", validate: "검증", example: "예제 불러오기", clear: "지우기", copy: "출력 복사", download: "JSON 다운로드", empty: "YAML을 먼저 입력하세요.", invalid: "잘못된 YAML: ", tooLong: "입력은 200,000자로 제한됩니다.", tooLarge: "변환된 JSON 출력이 너무 커서 안전하게 표시할 수 없습니다.", nonJson: "JSON으로 정확히 표현할 수 없는 값이 YAML에 포함되어 있습니다.", valid: "YAML이 유효합니다.", copied: "출력을 복사했습니다.", copyFail: "클립보드를 사용할 수 없습니다. 출력을 직접 선택해 복사하세요.", downloadFail: "이 브라우저에서는 다운로드할 수 없습니다.", downloaded: "JSON을 다운로드했습니다.", type: "최상위 유형", stats: "통계", keys: "키", items: "항목", hint: "날짜, 별칭, 앵커 및 사용자 정의 태그는 로컬 파서 변환 규칙을 따릅니다. 내용은 실행되지 않습니다." },
  es: { title: "Visor YAML", sub: "Analiza YAML localmente y revisa su representación JSON.", input: "Entrada YAML", output: "Salida analizada", view: "Ver", validate: "Validar", example: "Cargar ejemplo", clear: "Borrar", copy: "Copiar salida", download: "Descargar JSON", empty: "Introduce YAML primero.", invalid: "YAML no válido: ", tooLong: "La entrada está limitada a 200.000 caracteres.", tooLarge: "La salida JSON convertida es demasiado grande para mostrarla de forma segura.", nonJson: "El YAML contiene valores que no pueden representarse fielmente como JSON.", valid: "El YAML es válido.", copied: "Salida copiada.", copyFail: "El portapapeles no está disponible; selecciona y copia la salida manualmente.", downloadFail: "La descarga no está disponible en este navegador.", downloaded: "JSON descargado.", type: "Tipo superior", stats: "Estadísticas", keys: "claves", items: "elementos", hint: "Las fechas, alias, anclas y etiquetas personalizadas siguen las reglas de conversión del analizador local. No se ejecuta el contenido YAML." },
} as const;

const example = "name: FileMagic\nfeatures:\n  - local\n  - private\nsettings:\n  enabled: true\n  count: 3\n";
type Strings = (typeof strings)[keyof typeof strings];
function info(value: unknown, t: Strings) {
  const type = value === null ? "null" : Array.isArray(value) ? "array" : typeof value;
  const keys = value && typeof value === "object" && !Array.isArray(value) ? Object.keys(value).length : 0;
  const items = Array.isArray(value) ? value.length : 0;
  return `${t.type}: ${type} · ${t.stats}: ${keys} ${t.keys}, ${items} ${t.items}`;
}
export default function YamlViewer() {
  const { locale } = useI18n(); const t = strings[locale as keyof typeof strings] || strings.en;
  const [input, setInput] = useState(""); const [output, setOutput] = useState(""); const [error, setError] = useState(""); const [notice, setNotice] = useState(""); const [meta, setMeta] = useState("");
  const invalidate = () => { setOutput(""); setError(""); setNotice(""); setMeta(""); };
  const parseInput = () => { if (!input.trim()) throw new Error(t.empty); if (input.length > 200000) throw new Error(t.tooLong); const value = parse(input) as unknown; if (value === undefined) throw new Error(t.empty); return value; };
  const toJson = (value: unknown) => {
    const ancestors = new Set<object>();
    let nodes = 0;
    let estimatedLength = 0;
    const addOutputLength = (length: number) => {
      estimatedLength += length;
      if (estimatedLength > 1_000_000) throw new Error(t.tooLarge);
    };
    const inspect = (item: unknown, depth = 0) => {
      nodes += 1;
      if (nodes > 100000) throw new Error(t.tooLarge);
      // Bound serialization before JSON.stringify: YAML aliases can expand a small
      // parsed graph into a vastly larger JSON string when repeated by reference.
      addOutputLength(4 + depth * 2); // punctuation plus pretty-print indentation allowance per value
      if (item === null || typeof item === "boolean") { addOutputLength(item === null ? 4 : 5); return; }
      if (typeof item === "string") { addOutputLength(JSON.stringify(item).length); return; }
      if (typeof item === "number") { if (!Number.isFinite(item) || (Number.isInteger(item) && !Number.isSafeInteger(item))) throw new Error(t.nonJson); addOutputLength(String(item).length); return; }
      if (typeof item !== "object" || depth > 100 || ancestors.has(item)) throw new Error(t.nonJson);
      if (item instanceof Date) {
        if (!Number.isFinite(item.getTime())) throw new Error(t.nonJson);
        addOutputLength(JSON.stringify(item.toJSON()).length);
        return;
      }
      if (!Array.isArray(item)) {
        const prototype = Object.getPrototypeOf(item);
        if (prototype !== Object.prototype && prototype !== null) throw new Error(t.nonJson);
      }
      ancestors.add(item);
      const values = Array.isArray(item) ? item : Object.values(item);
      if (values.length > 10000) throw new Error(t.nonJson);
      if (!Array.isArray(item)) {
        for (const key of Object.keys(item)) addOutputLength(JSON.stringify(key).length + 1);
      }
      for (const child of values) inspect(child, depth + 1);
      ancestors.delete(item);
    };
    inspect(value);
    const text = JSON.stringify(value, null, 2);
    if (text === undefined) throw new Error(t.nonJson);
    if (text.length > 1_000_000) throw new Error(t.tooLarge);
    return text;
  };
  const view = () => { setError(""); setNotice(""); setOutput(""); setMeta(""); try { const value = parseInput(); const text = toJson(value); setOutput(text); setMeta(info(value, t)); } catch (e) { setError(e instanceof Error && (e.message === t.empty || e.message === t.tooLong || e.message === t.tooLarge || e.message === t.nonJson) ? e.message : `${t.invalid}${e instanceof Error ? e.message : ""}`); } };
  const validate = () => { setError(""); setNotice(""); try { toJson(parseInput()); setNotice(t.valid); } catch (e) { setError(e instanceof Error && (e.message === t.empty || e.message === t.tooLong || e.message === t.tooLarge || e.message === t.nonJson) ? e.message : `${t.invalid}${e instanceof Error ? e.message : ""}`); } };
  const copy = async () => { if (!output) return; setNotice(""); try { if (!navigator.clipboard?.writeText) throw new Error("clipboard"); await navigator.clipboard.writeText(output); setNotice(t.copied); } catch { setNotice(t.copyFail); } };
  const download = () => {
    if (!output) return;
    let url: string | null = null;
    let link: HTMLAnchorElement | null = null;
    try {
      url = URL.createObjectURL(new Blob([output], { type: "application/json;charset=utf-8" }));
      link = document.createElement("a"); link.href = url; link.download = "converted.json";
      document.body.appendChild(link); link.click(); link.remove(); link = null;
      const downloadUrl = url; window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000); url = null;
      setNotice(t.downloaded);
    } catch {
      link?.remove(); if (url) URL.revokeObjectURL(url); setNotice(t.downloadFail);
    }
  };
  return <main className="container mx-auto max-w-6xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t.title}</h1><p className="text-lg text-gray-600 dark:text-gray-400">{t.sub}</p><PrivacyBadge localProcessing /></header><section className="min-w-0 rounded-3xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"><div className="grid min-w-0 gap-5 md:grid-cols-2"><label className="min-w-0 font-semibold">{t.input}<textarea aria-invalid={!!error} aria-describedby={error ? "yaml-viewer-hint yaml-viewer-error" : "yaml-viewer-hint"} value={input} onChange={(e) => { setInput(e.target.value); invalidate(); }} spellCheck={false} rows={16} className="mt-2 block w-full min-w-0 rounded-xl border bg-gray-50 p-4 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:border-gray-700 dark:bg-gray-800" /></label><label className="min-w-0 font-semibold">{t.output}<textarea readOnly value={output} rows={16} className="mt-2 block w-full min-w-0 rounded-xl border bg-gray-50 p-4 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:border-gray-700 dark:bg-gray-800" /></label></div><div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={view} className="min-h-11 rounded-full bg-blue-600 px-5 py-3 font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2">{t.view}</button><button type="button" onClick={validate} className="min-h-11 rounded-full bg-gray-100 px-5 py-3 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 dark:bg-gray-800">{t.validate}</button><button type="button" onClick={() => { setInput(example); invalidate(); }} className="min-h-11 rounded-full bg-gray-100 px-5 py-3 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 dark:bg-gray-800">{t.example}</button><button type="button" onClick={() => { setInput(""); invalidate(); }} className="min-h-11 rounded-full bg-gray-100 px-5 py-3 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 dark:bg-gray-800">{t.clear}</button><button type="button" onClick={copy} disabled={!output} className="min-h-11 rounded-full bg-gray-100 px-5 py-3 font-semibold disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 dark:bg-gray-800">{t.copy}</button><button type="button" onClick={download} disabled={!output} className="min-h-11 rounded-full bg-gray-100 px-5 py-3 font-semibold disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 dark:bg-gray-800">{t.download}</button></div>{error && <p id="yaml-viewer-error" role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-red-700 dark:bg-red-950/30 dark:text-red-300">{error}</p>}{notice && <p role="status" className="mt-4 rounded-xl bg-green-50 p-3 text-green-700 dark:bg-green-950/30 dark:text-green-300">{notice}</p>}{meta && <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">{meta}</p>}<p id="yaml-viewer-hint" className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{t.hint}</p></section></main>;
}
