"use client";
import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

type RGB = { r: number; g: number; b: number };
function parseHex(value: string): RGB | null {
  const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim()); if (!match) return null;
  const raw = match[1].length === 3 ? [...match[1]].map(char => char + char).join("") : match[1];
  return { r: parseInt(raw.slice(0, 2), 16), g: parseInt(raw.slice(2, 4), 16), b: parseInt(raw.slice(4, 6), 16) };
}
function toHex({ r, g, b }: RGB) { return `#${[r, g, b].map(value => Math.round(Math.max(0, Math.min(255, value))).toString(16).padStart(2, "0")).join("").toUpperCase()}`; }
function rgbToHsl({ r, g, b }: RGB) {
  r /= 255; g /= 255; b /= 255; const max = Math.max(r, g, b), min = Math.min(r, g, b), delta = max - min; let h = 0; const l = (max + min) / 2; let s = 0;
  if (delta) { s = delta / (1 - Math.abs(2 * l - 1)); if (max === r) h = 60 * (((g - b) / delta) % 6); else if (max === g) h = 60 * ((b - r) / delta + 2); else h = 60 * ((r - g) / delta + 4); }
  return { h: (h + 360) % 360, s: s * 100, l: l * 100 };
}
function hslToRgb(h: number, s: number, l: number): RGB {
  s /= 100; l /= 100; const c = (1 - Math.abs(2 * l - 1)) * s; const x = c * (1 - Math.abs((h / 60) % 2 - 1)); const m = l - c / 2; let rp = 0, gp = 0, bp = 0;
  if (h < 60) [rp, gp] = [c, x]; else if (h < 120) [rp, gp] = [x, c]; else if (h < 180) [gp, bp] = [c, x]; else if (h < 240) [gp, bp] = [x, c]; else if (h < 300) [rp, bp] = [x, c]; else [rp, bp] = [c, x];
  return { r: (rp + m) * 255, g: (gp + m) * 255, b: (bp + m) * 255 };
}
function luminance(color: RGB) { const channels = [color.r, color.g, color.b].map(v => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }); return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]; }
function download(text: string, filename: string, type: string) { const url = URL.createObjectURL(new Blob([text], { type })); const anchor = document.createElement("a"); anchor.href = url; anchor.download = filename; anchor.click(); window.setTimeout(() => URL.revokeObjectURL(url), 0); }
export default function PaletteGenerator() {
  const { t } = useI18n(); const [input, setInput] = useState("#4F46E5"); const [count, setCount] = useState(5); const [notice, setNotice] = useState(""); const [randomError, setRandomError] = useState(false);
  const color = parseHex(input); const palette = useMemo(() => { if (!color) return []; const base = rgbToHsl(color); return Array.from({ length: count }, (_, i) => toHex(hslToRgb(base.h, base.s, count === 1 ? base.l : 96 - i * (88 / (count - 1))))); }, [input, count]);
  async function copy(text: string) { try { await navigator.clipboard.writeText(text); setNotice(t("palette.copied")); } catch { setNotice(t("palette.copyFailed")); } }
  function randomize() { try { if (!globalThis.crypto?.getRandomValues) throw new Error("unavailable"); const values = new Uint8Array(3); globalThis.crypto.getRandomValues(values); setInput(toHex({ r: values[0], g: values[1], b: values[2] })); setRandomError(false); setNotice(""); } catch { setRandomError(true); } }
  const css = palette.map((hex, i) => `  --color-${i + 1}: ${hex};`).join("\n");
  const json = JSON.stringify(palette, null, 2);
  return <main className="container mx-auto max-w-4xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t("palette.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("palette.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="rounded-2xl border bg-white p-5 dark:bg-gray-900"><div className="flex flex-wrap items-end gap-4"><label>{t("palette.base")}<input aria-label={t("palette.base")} value={input} onChange={e => { setInput(e.target.value); setNotice(""); setRandomError(false); }} className="mt-2 block rounded-lg border bg-gray-50 p-2 font-mono dark:bg-gray-800" /></label><label>{t("palette.picker")}<input aria-label={t("palette.picker")} type="color" value={color ? toHex(color) : "#000000"} onChange={e => { setInput(e.target.value); setNotice(""); setRandomError(false); }} className="mt-2 block h-10 w-16 rounded border" /></label><label>{t("palette.count")}<select aria-label={t("palette.count")} value={count} onChange={e => setCount(Number(e.target.value))} className="mt-2 block rounded-lg border bg-gray-50 p-2 dark:bg-gray-800">{Array.from({ length: 7 }, (_, i) => i + 3).map(n => <option key={n} value={n}>{n}</option>)}</select></label><button type="button" onClick={randomize} className="rounded-lg border px-4 py-2">{t("palette.random")}</button></div>{!color && <p role="alert" className="mt-3 text-sm text-red-600">{t("palette.invalid")}</p>}{randomError && <p role="alert" className="mt-3 text-sm text-red-600">{t("palette.randomUnavailable")}</p>}<p className="mt-3 text-sm text-gray-600 dark:text-gray-400">{t("palette.contrastNote")}</p><div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">{palette.map((hex, i) => { const rgb = parseHex(hex)!; const foreground = luminance(rgb) > 0.179 ? "#000000" : "#FFFFFF"; return <button type="button" key={`${hex}-${i}`} onClick={() => void copy(hex)} className="min-h-28 rounded-xl p-4 text-left font-mono" style={{ backgroundColor: hex, color: foreground }} aria-label={`${t("palette.copyColor")} ${hex}`}><span className="block text-lg font-bold">{hex}</span><span className="mt-2 block text-sm">{t("palette.foreground")}: {foreground}</span></button>; })}</div><div className="mt-5 flex flex-wrap gap-3"><button type="button" disabled={!palette.length} onClick={() => void copy(palette.join("\n"))} className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50">{t("palette.copyAll")}</button><button type="button" disabled={!palette.length} onClick={() => { try { download(json, "palette.json", "application/json"); setNotice(t("palette.downloaded")); } catch { setNotice(t("palette.downloadFailed")); } }} className="rounded-lg border px-4 py-2 disabled:opacity-50">{t("palette.downloadJson")}</button><button type="button" disabled={!palette.length} onClick={() => { try { download(`:root {\n${css}\n}\n`, "palette.css", "text/css"); setNotice(t("palette.downloaded")); } catch { setNotice(t("palette.downloadFailed")); } }} className="rounded-lg border px-4 py-2 disabled:opacity-50">{t("palette.downloadCss")}</button></div>{notice && <p role="status" className="mt-3 text-sm">{notice}</p>}</section><div className="mt-10"><RelatedTools currentPath="/palette-generator" /></div></main>;
}
