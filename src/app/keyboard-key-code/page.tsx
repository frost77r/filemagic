"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

type KeyInfo = { key: string; code: string; keyCode: number; which: number; ctrl: boolean; alt: boolean; shift: boolean; meta: boolean };
type Copy = { title: string; subtitle: string; focus: string; blur: string; clear: string; copy: string; copied: string; clipboard: string; key: string; code: string; keyCode: string; which: string; modifiers: string; empty: string; ctrl: string; alt: string; shift: string; meta: string; };
const copies: Copy[] = [
  { title: "Keyboard Key Code", subtitle: "Focus the capture area before pressing keys. Browser and system shortcuts may not be captured. Only the latest key is shown in this page; it is not saved or sent.", focus: "Capture area focused — press a key", blur: "Focus the capture area to inspect a key", clear: "Clear", copy: "Copy summary", copied: "Copied.", clipboard: "Clipboard unavailable; select the summary manually.", key: "event.key", code: "event.code", keyCode: "event.keyCode (legacy)", which: "event.which (legacy)", modifiers: "Modifiers", empty: "No key captured yet.", ctrl: "Ctrl", alt: "Alt", shift: "Shift", meta: "Meta" },
  { title: "键盘按键码查询", subtitle: "请先聚焦捕获区域再按键。浏览器和系统快捷键可能无法捕获。本页面仅显示最近一次按键，不会保存或发送。", focus: "捕获区域已聚焦——请按键", blur: "请聚焦捕获区域以查看按键", clear: "清除", copy: "复制摘要", copied: "已复制。", clipboard: "剪贴板不可用；请手动选择摘要。", key: "event.key", code: "event.code", keyCode: "event.keyCode（旧版）", which: "event.which（旧版）", modifiers: "修饰键", empty: "尚未捕获按键。", ctrl: "Ctrl", alt: "Alt", shift: "Shift", meta: "Meta" },
  { title: "キーボードキーコード", subtitle: "キーを調べる前にキャプチャ領域をフォーカスしてください。ブラウザやシステムのショートカットは取得できない場合があります。このページには直近のキーのみ表示し、保存・送信しません。", focus: "キャプチャ領域にフォーカス中 — キーを押してください", blur: "キーを調べるにはキャプチャ領域をフォーカス", clear: "クリア", copy: "概要をコピー", copied: "コピーしました。", clipboard: "クリップボードを利用できません。概要を手動で選択してください。", key: "event.key", code: "event.code", keyCode: "event.keyCode（旧式）", which: "event.which（旧式）", modifiers: "修飾キー", empty: "まだキーを取得していません。", ctrl: "Ctrl", alt: "Alt", shift: "Shift", meta: "Meta" },
  { title: "키보드 키 코드", subtitle: "키를 확인하기 전에 캡처 영역에 초점을 맞추세요. 브라우저와 시스템 단축키는 캡처되지 않을 수 있습니다. 이 페이지에는 가장 최근 키만 표시하며 저장하거나 전송하지 않습니다.", focus: "캡처 영역에 초점됨 — 키를 누르세요", blur: "키를 확인하려면 캡처 영역에 초점을 맞추세요", clear: "지우기", copy: "요약 복사", copied: "복사했습니다.", clipboard: "클립보드를 사용할 수 없습니다. 요약을 직접 선택하세요.", key: "event.key", code: "event.code", keyCode: "event.keyCode(레거시)", which: "event.which(레거시)", modifiers: "수정 키", empty: "아직 캡처된 키가 없습니다.", ctrl: "Ctrl", alt: "Alt", shift: "Shift", meta: "Meta" },
  { title: "Código de tecla", subtitle: "Enfoca el área de captura antes de pulsar. Es posible que los atajos del navegador y del sistema no se capturen. Esta página solo muestra la última tecla; no la guarda ni la envía.", focus: "Área enfocada: pulsa una tecla", blur: "Enfoca el área para inspeccionar una tecla", clear: "Borrar", copy: "Copiar resumen", copied: "Copiado.", clipboard: "El portapapeles no está disponible; selecciona el resumen manualmente.", key: "event.key", code: "event.code", keyCode: "event.keyCode (heredado)", which: "event.which (heredado)", modifiers: "Modificadores", empty: "Aún no se ha capturado ninguna tecla.", ctrl: "Ctrl", alt: "Alt", shift: "Mayús", meta: "Meta" },
];
export default function Page() {
  const { locale } = useI18n();
  const copy = copies[({ en: 0, zh: 1, ja: 2, ko: 3, es: 4 } as Record<string, number>)[locale] ?? 0];
  const [info, setInfo] = useState<KeyInfo | null>(null);
  const [focused, setFocused] = useState(false);
  const [status, setStatus] = useState("");
  const [keyAnnouncement, setKeyAnnouncement] = useState("");
  const captureRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = captureRef.current;
    if (!element || !focused) return undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (document.activeElement !== element) return;
      setInfo({
        key: event.key,
        code: event.code,
        keyCode: event.keyCode,
        which: event.which,
        ctrl: event.ctrlKey,
        alt: event.altKey,
        shift: event.shiftKey,
        meta: event.metaKey,
      });
      setKeyAnnouncement(`${copy.key}: ${event.key}; ${copy.code}: ${event.code}`);
      setStatus("");
    };
    element.addEventListener("keydown", handleKeyDown);
    return () => element.removeEventListener("keydown", handleKeyDown);
  }, [copy, focused]);

  const infoRows: [string, string][] = info ? [
    [copy.key, info.key], [copy.code, info.code], [copy.keyCode, String(info.keyCode)], [copy.which, String(info.which)],
    [copy.modifiers, [[info.ctrl, copy.ctrl], [info.alt, copy.alt], [info.shift, copy.shift], [info.meta, copy.meta]].filter(([enabled]) => enabled).map(([, label]) => label).join(" + ") || "—"],
  ] : [];

  async function copySummary() {
    if (!info) return;
    const summary = infoRows.map(([key, value]) => `${key}: ${value}`).join("\n");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(summary);
      setStatus(copy.copied);
    } catch {
      setStatus(copy.clipboard);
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
        <div ref={captureRef} role="group" aria-describedby="key-capture-help" tabIndex={0} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} className="min-h-11 rounded-xl border-2 border-dashed p-8 text-center outline-none focus:border-violet-500 focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900" aria-label={copy.title}>{focused ? copy.focus : copy.blur}</div>
        <p id="key-capture-help" className="text-sm text-gray-600 dark:text-gray-400">{focused ? copy.focus : copy.blur}</p>
        <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{keyAnnouncement}</p>
        {!info && <p className="text-sm text-gray-600 dark:text-gray-400">{copy.empty}</p>}
        {info && <dl className="grid gap-3 sm:grid-cols-2">{infoRows.map(([key, value]) => <div key={key} className="min-w-0 rounded bg-gray-50 p-3 dark:bg-gray-800"><dt className="text-sm text-gray-600 dark:text-gray-400">{key}</dt><dd className="break-all font-mono">{value}</dd></div>)}</dl>}
        <div className="flex flex-wrap gap-3">
          <button type="button" disabled={!info} onClick={() => void copySummary()} className="min-h-11 rounded-full bg-violet-600 px-5 py-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 disabled:opacity-50">{copy.copy}</button>
          <button type="button" onClick={() => { setInfo(null); setStatus(""); setKeyAnnouncement(""); }} className="min-h-11 rounded-full bg-gray-100 px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800">{copy.clear}</button>
        </div>
        {status && <p role="status" aria-live="polite" className="text-violet-600 dark:text-violet-300">{status}</p>}
      </section>
      <div className="mt-10"><RelatedTools currentPath="/keyboard-key-code" /></div>
    </main>
  );
}

export {};
