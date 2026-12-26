"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

type Copy = { title: string; subtitle: string; start: string; pause: string; resume: string; reset: string; lap: string; laps: string; idle: string; running: string; paused: string; lapLimit: string; lapTime: string; split: string; };
const copies: Copy[] = [
  { title: "Stopwatch", subtitle: "A monotonic local stopwatch. The display may refresh less often when this tab is in the background.", start: "Start", pause: "Pause", resume: "Resume", reset: "Reset", lap: "Lap", laps: "Laps", idle: "Ready", running: "Running", paused: "Paused", lapLimit: "Lap limit reached (1,000).", lapTime: "Lap time", split: "Split" },
  { title: "秒表计时器", subtitle: "使用单调时钟的本地秒表。标签页在后台时，显示刷新可能变慢。", start: "开始", pause: "暂停", resume: "继续", reset: "重置", lap: "计圈", laps: "圈次", idle: "准备就绪", running: "运行中", paused: "已暂停", lapLimit: "已达到圈次上限（1,000）。", lapTime: "圈次时间", split: "分段" },
  { title: "ストップウォッチ", subtitle: "単調時計を使うローカルストップウォッチです。タブがバックグラウンドでは表示更新が遅くなることがあります。", start: "開始", pause: "一時停止", resume: "再開", reset: "リセット", lap: "ラップ", laps: "ラップ記録", idle: "準備完了", running: "計測中", paused: "一時停止中", lapLimit: "ラップ上限（1,000）に達しました。", lapTime: "ラップ時間", split: "スプリット" },
  { title: "스톱워치", subtitle: "단조 시계를 사용하는 로컬 스톱워치입니다. 탭이 백그라운드에 있으면 화면 갱신이 느려질 수 있습니다.", start: "시작", pause: "일시정지", resume: "계속", reset: "초기화", lap: "랩", laps: "랩 기록", idle: "준비됨", running: "실행 중", paused: "일시정지됨", lapLimit: "랩 제한(1,000)에 도달했습니다.", lapTime: "랩 시간", split: "구간" },
  { title: "Cronómetro", subtitle: "Cronómetro local con reloj monotónico. La pantalla puede actualizarse menos cuando la pestaña está en segundo plano.", start: "Iniciar", pause: "Pausar", resume: "Continuar", reset: "Reiniciar", lap: "Vuelta", laps: "Vueltas", idle: "Listo", running: "En marcha", paused: "Pausado", lapLimit: "Se alcanzó el límite de vueltas (1.000).", lapTime: "Tiempo de vuelta", split: "Parcial" },
];

function formatDuration(milliseconds: number) {
  const centiseconds = Math.floor(Math.max(0, milliseconds) / 10);
  const seconds = Math.floor(centiseconds / 100);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  return `${String(hours).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}.${String(centiseconds % 100).padStart(2, "0")}`;
}

export default function Page() {
  const { locale } = useI18n();
  const copy = copies[({ en: 0, zh: 1, ja: 2, ko: 3, es: 4 } as Record<string, number>)[locale] ?? 0];
  const [running, setRunning] = useState(false);
  const [started, setStarted] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [laps, setLaps] = useState<number[]>([]);
  const accumulated = useRef(0);
  const startedAt = useRef(0);
  const displayTimer = useRef<number | undefined>(undefined);

  function currentElapsed() {
    return accumulated.current + (running ? performance.now() - startedAt.current : 0);
  }

  useEffect(() => {
    if (!running) return undefined;
    const tick = () => {
      setElapsed(currentElapsed());
      displayTimer.current = window.setTimeout(tick, 40);
    };
    tick();
    return () => {
      if (displayTimer.current !== undefined) window.clearTimeout(displayTimer.current);
      displayTimer.current = undefined;
    };
  }, [running]);

  function toggle() {
    if (running) {
      const now = currentElapsed();
      accumulated.current = now;
      setElapsed(now);
      setRunning(false);
    } else {
      startedAt.current = performance.now();
      setStarted(true);
      setRunning(true);
    }
  }

  function reset() {
    setRunning(false);
    setStarted(false);
    accumulated.current = 0;
    startedAt.current = 0;
    setElapsed(0);
    setLaps([]);
  }

  function recordLap() {
    if (!running || laps.length >= 1000) return;
    const now = currentElapsed();
    setElapsed(now);
    setLaps((previous) => {
      // Keep the cap inside the state transition as well as on the button.
      // This prevents rapid clicks from exceeding the documented limit before
      // React has rendered the disabled state.
      if (previous.length >= 1000) return previous;
      return [now, ...previous];
    });
  }

  const status = running ? copy.running : started ? copy.paused : copy.idle;
  return (
    <main className="container mx-auto max-w-3xl px-4 py-12">
      <header className="mb-8 text-center">
        <h1 className="mb-3 text-4xl font-extrabold">{copy.title}</h1>
        <p className="text-gray-600 dark:text-gray-400">{copy.subtitle}</p>
        <PrivacyBadge localProcessing />
      </header>
      <section className="space-y-5 rounded-2xl border bg-white p-6 dark:bg-gray-900">
        <output role="timer" aria-live="off" className="block max-w-full break-all text-center font-mono text-[clamp(1.5rem,9vw,3.75rem)] font-bold tabular-nums">{formatDuration(elapsed)}</output>
        <p role="status" aria-live="polite" className="text-center text-sm text-gray-500 dark:text-gray-400">{status}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" onClick={toggle} className="min-h-11 rounded-full bg-violet-600 px-5 py-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900">{running ? copy.pause : started ? copy.resume : copy.start}</button>
          <button type="button" disabled={!running || laps.length >= 1000} onClick={recordLap} className="min-h-11 rounded-full bg-gray-100 px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 disabled:opacity-50 dark:bg-gray-800 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900">{copy.lap}</button>
          <button type="button" onClick={reset} className="min-h-11 rounded-full bg-gray-100 px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900">{copy.reset}</button>
        </div>
        <h2 className="font-semibold">{copy.laps} ({laps.length})</h2>
        <ol tabIndex={0} aria-label={copy.laps} className="max-h-72 space-y-2 overflow-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900">
          {laps.map((lapTime, index) => {
            const previous = index + 1 < laps.length ? laps[index + 1] : 0;
            return <li key={`${index}-${lapTime}`} className="flex flex-wrap justify-between gap-2 rounded bg-gray-50 p-3 dark:bg-gray-800"><span>#{laps.length - index}</span><span>{copy.lapTime}: <code>{formatDuration(lapTime - previous)}</code></span><span>{copy.split}: <code>{formatDuration(lapTime)}</code></span></li>;
          })}
        </ol>
        {laps.length >= 1000 && <p role="status" className="text-sm text-amber-700 dark:text-amber-300">{copy.lapLimit}</p>}
      </section>
      <div className="mt-10"><RelatedTools currentPath="/stopwatch" /></div>
    </main>
  );
}

export {};
