"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

type Mode = "amount" | "percent";
type Result = { complete: boolean; finish: number; remainingHours: number; rate: number };

type Copy = {
  title: string; subtitle: string; start: string; elapsed: string; mode: string; amountMode: string;
  percentMode: string; completed: string; total: string; percent: string; calculate: string;
  estimated: string; remaining: string; rate: string; complete: string; invalid: string;
  estimateNote: string; hours: string; minutes: string;
};

const copies: Copy[] = [
  { title: "ETA Calculator", subtitle: "Estimate completion from elapsed time and progress. ETA is based on the current average rate, not a guarantee.", start: "Start time", elapsed: "Elapsed time (hours)", mode: "Progress mode", amountMode: "Completed / total amount", percentMode: "Elapsed time / completed percentage", completed: "Completed amount", total: "Total amount", percent: "Completed percentage", calculate: "Calculate", estimated: "Estimated completion", remaining: "Remaining time", rate: "Average rate / hour", complete: "Already complete", invalid: "Enter a valid past start time, a positive elapsed time, and valid positive progress. Total must be at least the completed amount; percentage must be at most 100%.", estimateNote: "This is a local estimate based on the current average rate.", hours: "h", minutes: "min" },
  { title: "ETA 计算器", subtitle: "根据已用时间和进度估算完成时间。ETA 基于当前平均速率，并非保证。", start: "开始时间", elapsed: "已用时长（小时）", mode: "进度模式", amountMode: "已完成量 / 总量", percentMode: "已用时长 / 已完成百分比", completed: "已完成量", total: "总量", percent: "已完成百分比", calculate: "计算", estimated: "预计完成时间", remaining: "剩余时间", rate: "平均速率/小时", complete: "已完成", invalid: "请输入有效的过去开始时间、正数已用时长和有效的正数进度。总量必须不小于已完成量；百分比不能超过 100%。", estimateNote: "这是基于当前平均速率的本地估算。", hours: "小时", minutes: "分钟" },
  { title: "ETA 計算機", subtitle: "経過時間と進捗から完了時刻を推定します。現在の平均速度に基づく目安であり、保証ではありません。", start: "開始時刻", elapsed: "経過時間（時間）", mode: "進捗モード", amountMode: "完了量 / 合計量", percentMode: "経過時間 / 完了率", completed: "完了量", total: "合計量", percent: "完了率", calculate: "計算", estimated: "完了予定時刻", remaining: "残り時間", rate: "平均速度/時間", complete: "完了済み", invalid: "過去の有効な開始時刻、正の経過時間、有効な正の進捗を入力してください。合計量は完了量以上、完了率は 100% 以下にしてください。", estimateNote: "現在の平均速度に基づくローカルな推定です。", hours: "時間", minutes: "分" },
  { title: "ETA 계산기", subtitle: "경과 시간과 진행률로 완료 시각을 추정합니다. 현재 평균 속도에 따른 추정치이며 보장되지 않습니다.", start: "시작 시간", elapsed: "경과 시간(시간)", mode: "진행 모드", amountMode: "완료량 / 전체량", percentMode: "경과 시간 / 완료 백분율", completed: "완료량", total: "전체량", percent: "완료 백분율", calculate: "계산", estimated: "예상 완료", remaining: "남은 시간", rate: "시간당 평균 속도", complete: "완료됨", invalid: "과거의 유효한 시작 시간, 양수 경과 시간과 유효한 양의 진행률을 입력하세요. 전체량은 완료량 이상이어야 하며 백분율은 100% 이하여야 합니다.", estimateNote: "현재 평균 속도에 기반한 로컬 추정치입니다.", hours: "시간", minutes: "분" },
  { title: "Calculadora ETA", subtitle: "Estima la finalización según el tiempo transcurrido y el progreso. Se basa en el ritmo medio actual y no es una garantía.", start: "Hora de inicio", elapsed: "Tiempo transcurrido (horas)", mode: "Modo de progreso", amountMode: "Cantidad completada / total", percentMode: "Tiempo transcurrido / porcentaje completado", completed: "Cantidad completada", total: "Cantidad total", percent: "Porcentaje completado", calculate: "Calcular", estimated: "Finalización estimada", remaining: "Tiempo restante", rate: "Ritmo medio / hora", complete: "Completado", invalid: "Introduce una fecha pasada válida, un tiempo transcurrido positivo y un progreso positivo válido. El total debe ser al menos lo completado; el porcentaje no puede superar el 100 %.", estimateNote: "Es una estimación local basada en el ritmo medio actual.", hours: "h", minutes: "min" },
];

function localDateTimeValue(date: Date) {
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

function formatDuration(hours: number, copy: Copy) {
  const wholeHours = Math.floor(hours);
  const minutes = Math.round((hours - wholeHours) * 60);
  if (minutes === 60) return `${wholeHours + 1} ${copy.hours} 0 ${copy.minutes}`;
  return `${wholeHours} ${copy.hours} ${minutes} ${copy.minutes}`;
}

export default function Page() {
  const { locale } = useI18n();
  const copy = copies[({ en: 0, zh: 1, ja: 2, ko: 3, es: 4 } as Record<string, number>)[locale] ?? 0];
  const [start, setStart] = useState("");
  const [elapsed, setElapsed] = useState("1");
  const [mode, setMode] = useState<Mode>("amount");
  const [completed, setCompleted] = useState("1");
  const [total, setTotal] = useState("10");
  const [percent, setPercent] = useState("10");
  const [result, setResult] = useState<Result | null>(null);
  const [hasError, setHasError] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const copyRequest = useRef(0);

  useEffect(() => {
    setStart(localDateTimeValue(new Date(Date.now() - 3_600_000)));
  }, []);

  function invalidateCopy() {
    copyRequest.current++;
    setCopyStatus("");
  }

  function update(setter: (value: string) => void, value: string) {
    setter(value);
    invalidateCopy();
    setResult(null);
    setHasError(false);
  }

  function calculate() {
    invalidateCopy();
    const startMs = Date.parse(start);
    const elapsedHours = Number(elapsed);
    const completedAmount = Number(completed);
    const totalAmount = Number(total);
    const completionPercent = Number(percent);
    const now = Date.now();
    const validStart = Number.isFinite(startMs) && startMs <= now;
    const validElapsed = Number.isFinite(elapsedHours) && elapsedHours > 0 && elapsedHours < 1e12;
    const validAmount = mode === "amount"
      ? Number.isFinite(completedAmount) && completedAmount > 0 && Number.isFinite(totalAmount) && totalAmount >= completedAmount && totalAmount < 1e15
      : Number.isFinite(completionPercent) && completionPercent > 0 && completionPercent <= 100;

    if (!validStart || !validElapsed || !validAmount) {
      setResult(null);
      setHasError(true);
      return;
    }

    const complete = mode === "amount" ? completedAmount === totalAmount : completionPercent === 100;
    const remainingHours = complete
      ? 0
      : mode === "amount"
        ? elapsedHours * ((totalAmount - completedAmount) / completedAmount)
        : elapsedHours * ((100 - completionPercent) / completionPercent);
    const finish = startMs + (elapsedHours + remainingHours) * 3_600_000;
    const rate = mode === "amount" ? completedAmount / elapsedHours : completionPercent / elapsedHours;
    if (!Number.isFinite(finish) || !Number.isFinite(remainingHours) || !Number.isFinite(rate) || finish > 8.64e15) {
      setResult(null);
      setHasError(true);
      return;
    }

    setHasError(false);
    setResult({ complete: remainingHours === 0, finish, remainingHours, rate });
  }

  const output = result
    ? result.complete
      ? `${copy.complete} · ${copy.estimateNote}`
      : `${copy.estimated}: ${new Date(result.finish).toLocaleString(({ en: "en-US", zh: "zh-CN", ja: "ja-JP", ko: "ko-KR", es: "es-ES" } as Record<string, string>)[locale] ?? "en-US")} · ${copy.remaining}: ${formatDuration(result.remainingHours, copy)} · ${copy.rate}: ${result.rate.toPrecision(5)} · ${copy.estimateNote}`
    : "";

  async function copyResult() {
    if (!output) return;
    const request = ++copyRequest.current;
    setCopyStatus("");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(output);
      if (request === copyRequest.current) setCopyStatus("Copied to clipboard.");
    } catch {
      if (request === copyRequest.current) setCopyStatus("Clipboard unavailable; select and copy manually.");
    }
  }

  return (
    <main className="container mx-auto max-w-3xl px-4 py-12">
      <header className="mb-8 text-center">
        <h1 className="mb-3 text-4xl font-extrabold">{copy.title}</h1>
        <p className="text-gray-600 dark:text-gray-400">{copy.subtitle}</p>
        <PrivacyBadge localProcessing />
      </header>
      <section className="space-y-4 rounded-2xl border bg-white p-6 dark:bg-gray-900">
        <label className="block font-medium">{copy.start}
          <input type="datetime-local" value={start} onChange={(event) => update(setStart, event.target.value)} className="mt-1 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" />
        </label>
        <label className="block font-medium">{copy.elapsed}
          <input type="number" min="0" step="any" value={elapsed} onChange={(event) => update(setElapsed, event.target.value)} className="mt-1 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" />
        </label>
        <label className="block font-medium">{copy.mode}
          <select value={mode} onChange={(event) => { setMode(event.target.value as Mode); invalidateCopy(); setResult(null); setHasError(false); }} className="mt-1 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900">
            <option value="amount">{copy.amountMode}</option>
            <option value="percent">{copy.percentMode}</option>
          </select>
        </label>
        {mode === "amount" ? <div className="grid gap-4 sm:grid-cols-2">
          <label className="block font-medium">{copy.completed}<input type="number" min="0" step="any" value={completed} onChange={(event) => update(setCompleted, event.target.value)} className="mt-1 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" /></label>
          <label className="block font-medium">{copy.total}<input type="number" min="0" step="any" value={total} onChange={(event) => update(setTotal, event.target.value)} className="mt-1 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" /></label>
        </div> : <label className="block font-medium">{copy.percent}
          <input type="number" min="0" max="100" step="any" value={percent} onChange={(event) => update(setPercent, event.target.value)} className="mt-1 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" />
        </label>}
        <button type="button" onClick={calculate} className="min-h-11 rounded-full bg-violet-600 px-5 py-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900">{copy.calculate}</button>
        {hasError && <p role="alert" className="text-red-600 dark:text-red-400">{copy.invalid}</p>}
        {output && <div className="flex flex-wrap items-center gap-3 rounded bg-gray-50 p-4 dark:bg-gray-800 dark:text-gray-100"><p role="status" aria-live="polite" className="min-w-0 flex-1 break-words">{output}</p><button type="button" onClick={() => void copyResult()} className="min-h-11 shrink-0 rounded border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2">Copy result</button></div>}
        {copyStatus && <p role="status" aria-live="polite" className="text-sm text-violet-600 dark:text-violet-400">{copyStatus}</p>}
      </section>
      <div className="mt-10"><RelatedTools currentPath="/eta-calculator" /></div>
    </main>
  );
}

export {};
