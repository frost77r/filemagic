"use client";

import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import { useRef, useState } from "react";

type Kind = "added" | "removed" | "changed" | "same";
type Diff = { kind: Kind; path: string; before?: unknown; after?: unknown };
const MAX_INPUT = 200_000;
const EXAMPLE_LEFT = '{\n  "name": "FileMagic",\n  "features": ["local", "private"],\n  "version": 1\n}';
const EXAMPLE_RIGHT = '{\n  "name": "FileMagic",\n  "features": ["local", "fast"],\n  "version": 2,\n  "secure": true\n}';

const copy = {
  en: { title: "JSON Diff", subtitle: "Compare JSON structures locally and inspect every change.", left: "Original JSON", right: "Updated JSON", compare: "Compare", example: "Load example", clear: "Clear", copy: "Copy result", result: "Diff result", same: "No differences", added: "Added", removed: "Removed", changed: "Changed", invalid: "Invalid JSON: ", empty: "Both JSON inputs are required.", tooLong: "Each input must be 200,000 characters or fewer.", tooDeep: "JSON is too deep or contains too many values.", nonFinite: "A number is outside JavaScript's finite range and cannot be compared safely.", unsafeNumber: "An integer is outside JavaScript's safe range and cannot be compared safely.", copied: "Result copied.", copyFailed: "Clipboard unavailable. Select and copy the result manually.", hint: "Objects are compared by sorted key and arrays by index; reordering is not called a move.", primitive: "value" },
  zh: { title: "JSON 差异比较", subtitle: "在本地比较 JSON 结构并查看每一处变化。", left: "原始 JSON", right: "更新后的 JSON", compare: "比较", example: "加载示例", clear: "清空", copy: "复制结果", result: "差异结果", same: "没有差异", added: "新增", removed: "删除", changed: "修改", invalid: "JSON 无效：", empty: "需要填写两个 JSON 输入。", tooLong: "每个输入不得超过 200,000 个字符。", tooDeep: "JSON 嵌套过深或值数量过多。", nonFinite: "数字超出 JavaScript 有限数值范围，无法安全比较。", unsafeNumber: "整数超出 JavaScript 安全范围，无法安全比较。", copied: "结果已复制。", copyFailed: "剪贴板不可用，请手动选择并复制结果。", hint: "对象按排序后的键比较，数组按索引比较；重新排序不会被称为移动。", primitive: "值" },
  ja: { title: "JSON 差分", subtitle: "JSON 構造をローカルで比較し、変更箇所を確認します。", left: "元の JSON", right: "更新後の JSON", compare: "比較", example: "例を読み込む", clear: "クリア", copy: "結果をコピー", result: "差分結果", same: "差分はありません", added: "追加", removed: "削除", changed: "変更", invalid: "無効な JSON: ", empty: "両方の JSON を入力してください。", tooLong: "各入力は 200,000 文字以内です。", tooDeep: "JSON が深すぎるか、値が多すぎます。", nonFinite: "数値が JavaScript の有限範囲を超えており、安全に比較できません。", unsafeNumber: "整数が JavaScript の安全な範囲を超えており、安全に比較できません。", copied: "結果をコピーしました。", copyFailed: "クリップボードを利用できません。結果を手動でコピーしてください。", hint: "オブジェクトはキー順、配列はインデックスで比較します。並べ替えは移動とは表示しません。", primitive: "値" },
  ko: { title: "JSON 차이 비교", subtitle: "JSON 구조를 브라우저에서 비교하고 변경 사항을 확인합니다.", left: "원본 JSON", right: "변경된 JSON", compare: "비교", example: "예제 불러오기", clear: "지우기", copy: "결과 복사", result: "차이 결과", same: "차이가 없습니다", added: "추가", removed: "삭제", changed: "변경", invalid: "잘못된 JSON: ", empty: "두 JSON 입력을 모두 작성하세요.", tooLong: "각 입력은 200,000자 이하여야 합니다.", tooDeep: "JSON이 너무 깊거나 값이 너무 많습니다.", nonFinite: "숫자가 JavaScript의 유한 범위를 벗어나 안전하게 비교할 수 없습니다.", unsafeNumber: "정수가 JavaScript의 안전한 범위를 벗어나 안전하게 비교할 수 없습니다.", copied: "결과를 복사했습니다.", copyFailed: "클립보드를 사용할 수 없습니다. 결과를 직접 선택해 복사하세요.", hint: "객체는 정렬된 키로, 배열은 인덱스로 비교합니다. 재정렬은 이동으로 표시하지 않습니다.", primitive: "값" },
  es: { title: "Diferencias JSON", subtitle: "Compara estructuras JSON localmente y revisa cada cambio.", left: "JSON original", right: "JSON actualizado", compare: "Comparar", example: "Cargar ejemplo", clear: "Borrar", copy: "Copiar resultado", result: "Resultado", same: "Sin diferencias", added: "Añadido", removed: "Eliminado", changed: "Cambiado", invalid: "JSON no válido: ", empty: "Se necesitan ambos JSON.", tooLong: "Cada entrada debe tener 200.000 caracteres o menos.", tooDeep: "El JSON es demasiado profundo o tiene demasiados valores.", nonFinite: "Un número supera el rango finito de JavaScript y no se puede comparar de forma segura.", unsafeNumber: "Un entero supera el rango seguro de JavaScript y no se puede comparar de forma segura.", copied: "Resultado copiado.", copyFailed: "El portapapeles no está disponible. Selecciona y copia el resultado manualmente.", hint: "Los objetos se comparan por clave ordenada y los arrays por índice; reordenar no se llama movimiento.", primitive: "valor" },
} as const;

function pointer(parent: string, key: string) { return `${parent}/${key.replace(/~/g, "~0").replace(/\//g, "~1")}` || "/"; }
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
      if (!token) continue;
      const value = Number(token);
      if (!Number.isFinite(value)) throw new Error("NONFINITE");
      if (Object.is(value, -0)) throw new Error("UNSAFENUMBER");
      const normalize = (text: string) => {
        const match = /^(-?)(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(text);
        if (!match) return null;
        const fraction = match[3] || "";
        let digits = `${match[2]}${fraction}`.replace(/^0+/, "");
        if (!digits) return "0";
        let exponent = Number(match[4] || 0) - fraction.length;
        while (digits.endsWith("0")) { digits = digits.slice(0, -1); exponent += 1; }
        return `${match[1]}${digits}e${exponent}`;
      };
      if (normalize(token) !== normalize(String(value))) throw new Error("UNSAFENUMBER");
      i += token.length - 1;
    }
  }
}
function inspect(value: unknown, depth = 0, state = { nodes: 0 }) {
  state.nodes += 1;
  if (depth > 100 || state.nodes > 10_000) throw new Error("LIMIT");
  if (typeof value === "number") {
    if (!Number.isFinite(value)) throw new Error("NONFINITE");
    if (Number.isInteger(value) && !Number.isSafeInteger(value)) throw new Error("UNSAFENUMBER");
  }
  if (value && typeof value === "object") Object.values(value).forEach((item) => inspect(item, depth + 1, state));
}
function equal(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (Array.isArray(a) || Array.isArray(b)) {
    return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((item, index) => equal(item, b[index]));
  }
  if (a && b && typeof a === "object" && typeof b === "object") {
    const left = a as Record<string, unknown>;
    const right = b as Record<string, unknown>;
    const keys = Object.keys(left);
    return keys.length === Object.keys(right).length && keys.every((key) => Object.prototype.hasOwnProperty.call(right, key) && equal(left[key], right[key]));
  }
  return false;
}
function compare(a: unknown, b: unknown, path = ""): Diff[] {
  if (equal(a, b)) return [];
  if (Array.isArray(a) && Array.isArray(b)) {
    const out: Diff[] = [];
    for (let i = 0; i < Math.max(a.length, b.length); i += 1) {
      const p = pointer(path, String(i));
      if (i >= a.length) out.push({ kind: "added", path: p, after: b[i] });
      else if (i >= b.length) out.push({ kind: "removed", path: p, before: a[i] });
      else out.push(...compare(a[i], b[i], p));
    }
    return out;
  }
  if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
    const out: Diff[] = [];
    const keys = Array.from(new Set([...Object.keys(a), ...Object.keys(b)])).sort();
    for (const key of keys) {
      const p = pointer(path, key);
      if (!Object.prototype.hasOwnProperty.call(a, key)) out.push({ kind: "added", path: p, after: (b as Record<string, unknown>)[key] });
      else if (!Object.prototype.hasOwnProperty.call(b, key)) out.push({ kind: "removed", path: p, before: (a as Record<string, unknown>)[key] });
      else out.push(...compare((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key], p));
    }
    return out;
  }
  return [{ kind: "changed", path, before: a, after: b }];
}
function format(value: unknown) { return JSON.stringify(value); }
function resultText(diffs: Diff[], t: (typeof copy)[keyof typeof copy]) {
  if (!diffs.length) return t.same;
  return diffs.map((d) => `${d.kind === "added" ? "+" : d.kind === "removed" ? "-" : "~"} ${d.path || "$"} ${d.kind === "added" ? format(d.after) : d.kind === "removed" ? format(d.before) : `${format(d.before)} → ${format(d.after)}`}`).join("\n");
}

export default function JsonDiff() {
  const { locale } = useI18n();
  const t = copy[locale] || copy.en;
  const [left, setLeft] = useState(""); const [right, setRight] = useState("");
  const [diffs, setDiffs] = useState<Diff[] | null>(null); const [error, setError] = useState(""); const [notice, setNotice] = useState("");
  const copyRequest = useRef(0);
  const invalidate = () => { copyRequest.current += 1; setDiffs(null); setError(""); setNotice(""); };
  const doCompare = () => {
    copyRequest.current += 1;
    setNotice(""); setError(""); setDiffs(null);
    if (!left.trim() || !right.trim()) { setError(t.empty); return; }
    if (left.length > MAX_INPUT || right.length > MAX_INPUT) { setError(t.tooLong); return; }
    try { rejectRoundedNumbers(left); rejectRoundedNumbers(right); const a = JSON.parse(left) as unknown; const b = JSON.parse(right) as unknown; inspect(a); inspect(b); setDiffs(compare(a, b)); }
    catch (e) { setError(e instanceof Error && e.message === "LIMIT" ? t.tooDeep : e instanceof Error && e.message === "NONFINITE" ? t.nonFinite : e instanceof Error && e.message === "UNSAFENUMBER" ? t.unsafeNumber : `${t.invalid}${e instanceof Error ? e.message : ""}`); }
  };
  const copyResult = async () => {
    if (!diffs) return;
    const request = ++copyRequest.current;
    setNotice("");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(resultText(diffs, t));
      if (request === copyRequest.current) setNotice(t.copied);
    } catch {
      if (request === copyRequest.current) setNotice(t.copyFailed);
    }
  };
  return <main className="container mx-auto max-w-6xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t.title}</h1><p className="text-lg text-gray-600 dark:text-gray-400">{t.subtitle}</p><PrivacyBadge localProcessing /></header>
    <section className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"><div className="grid min-w-0 gap-5 md:grid-cols-2"><label className="min-w-0 font-semibold">{t.left}<span className="float-right text-xs font-normal text-gray-500">{left.length.toLocaleString()} / {MAX_INPUT.toLocaleString()}</span><textarea value={left} maxLength={MAX_INPUT} onChange={(e) => { setLeft(e.target.value); invalidate(); }} spellCheck={false} rows={14} aria-describedby="json-diff-hint" className="mt-2 block min-w-0 w-full max-w-full rounded-xl border bg-gray-50 p-4 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 dark:border-gray-700 dark:bg-gray-800" /></label><label className="min-w-0 font-semibold">{t.right}<span className="float-right text-xs font-normal text-gray-500">{right.length.toLocaleString()} / {MAX_INPUT.toLocaleString()}</span><textarea value={right} maxLength={MAX_INPUT} onChange={(e) => { setRight(e.target.value); invalidate(); }} spellCheck={false} rows={14} aria-describedby="json-diff-hint" className="mt-2 block min-w-0 w-full max-w-full rounded-xl border bg-gray-50 p-4 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 dark:border-gray-700 dark:bg-gray-800" /></label></div><div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={doCompare} className="min-h-11 rounded-full bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 focus-visible:ring-offset-white">{t.compare}</button><button type="button" onClick={() => { setLeft(EXAMPLE_LEFT); setRight(EXAMPLE_RIGHT); invalidate(); }} className="min-h-11 rounded-full bg-gray-100 px-5 py-3 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-gray-800">{t.example}</button><button type="button" onClick={() => { setLeft(""); setRight(""); invalidate(); }} className="min-h-11 rounded-full bg-gray-100 px-5 py-3 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-gray-800">{t.clear}</button>{diffs && <button type="button" onClick={copyResult} className="min-h-11 rounded-full bg-gray-100 px-5 py-3 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-gray-800">{t.copy}</button>}</div>{error && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-red-700 dark:bg-red-950/30 dark:text-red-300">{error}</p>}{notice && <p role="status" className="mt-4 rounded-xl bg-green-50 p-3 text-green-700 dark:bg-green-950/30 dark:text-green-300">{notice}</p>}
      <div className="mt-6"><h2 className="mb-3 text-xl font-bold">{t.result}</h2><div role="region" aria-label={t.result}>{diffs === null ? <p className="rounded-xl bg-gray-50 p-4 text-gray-500 dark:bg-gray-800 dark:text-gray-400">—</p> : !diffs.length ? <p className="rounded-xl bg-green-50 p-4 text-green-700 dark:bg-green-950/30 dark:text-green-300">{t.same}</p> : <div tabIndex={0} aria-label={t.result} className="max-h-[32rem] overflow-auto rounded-xl bg-gray-950 p-4 font-mono text-sm text-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900">{diffs.map((d, i) => <div key={`${d.path}-${i}`} className={`min-w-0 break-all ${d.kind === "added" ? "text-green-300" : d.kind === "removed" ? "text-red-300" : "text-yellow-200"}`}>{d.kind === "added" ? "+" : d.kind === "removed" ? "-" : "~"} {d.path || "$"} {d.kind === "added" ? format(d.after) : d.kind === "removed" ? format(d.before) : `${format(d.before)} → ${format(d.after)}`}</div>)}</div>}</div></div><p id="json-diff-hint" className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{t.hint}</p></section></main>;
}
