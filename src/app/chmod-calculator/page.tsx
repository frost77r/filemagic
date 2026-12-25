"use client";
import { useRef, useState } from "react";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

const labels = ["Owner", "Group", "Others"];
const initial = [[true, true, true], [true, false, true], [true, false, true]];
function modeValue(bits: boolean[][], special: boolean[]) { return `${special[0] ? 4 : 0}${special[1] ? 2 : 0}${special[2] ? 1 : 0}${bits.map(group => group.reduce((n, enabled, i) => n + (enabled ? [4, 2, 1][i] : 0), 0)).join("")}`; }
function symbolic(mode: string) {
  const digits = mode.padStart(4, "0");
  const special = Number(digits[0]);
  const chars = digits.slice(1).split("").map(digit => [4, 2, 1].map((bit, i) => Number(digit) & bit ? ["r", "w", "x"][i] : "-").join("").split(""));
  if (special & 4) chars[0][2] = chars[0][2] === "x" ? "s" : "S";
  if (special & 2) chars[1][2] = chars[1][2] === "x" ? "s" : "S";
  if (special & 1) chars[2][2] = chars[2][2] === "x" ? "t" : "T";
  return chars.flat().join("");
}
export default function ChmodCalculator() {
  const [bits, setBits] = useState<boolean[][]>(initial);
  const [special, setSpecial] = useState([false, false, false]);
  const [input, setInput] = useState("755"); const [error, setError] = useState(""); const [copied, setCopied] = useState("");
  const copySequence = useRef(0);
  const mode = modeValue(bits, special); const sym = symbolic(mode);
  function clearCopyFeedback() { copySequence.current++; setCopied(""); }
  function load(value: string) {
    setInput(value); clearCopyFeedback();
    if (!/^[0-7]{3,4}$/.test(value)) { setError("Enter exactly 3 or 4 ASCII octal digits (0–7)."); return; }
    setError(""); const full = value.padStart(4, "0");
    setSpecial([Boolean(Number(full[0]) & 4), Boolean(Number(full[0]) & 2), Boolean(Number(full[0]) & 1)]);
    setBits(full.slice(1).split("").map(d => [4, 2, 1].map(bit => Boolean(Number(d) & bit))));
  }
  async function copy(value: string, name: string) { const sequence = ++copySequence.current; setCopied(""); try { await navigator.clipboard.writeText(value); if (sequence === copySequence.current) setCopied(`${name} copied.`); } catch { if (sequence === copySequence.current) setCopied("Clipboard is unavailable; select and copy the value manually."); } }
  return <main className="container mx-auto max-w-3xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">Chmod Permission Calculator</h1><p className="text-gray-600 dark:text-gray-400">Convert Unix permissions between octal and symbolic notation. This tool only calculates; it never runs commands.</p><PrivacyBadge localProcessing /></header><section className="space-y-6 rounded-2xl border bg-white p-6 dark:bg-gray-900"><label className="block font-medium">Load octal mode (3 or 4 digits)<input aria-label="Octal mode" aria-invalid={!!error || undefined} aria-describedby={error ? "chmod-mode-error" : undefined} value={input} onChange={e => load(e.target.value)} className="mt-2 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800" /></label>{error && <p id="chmod-mode-error" role="alert" className="text-red-600 dark:text-red-400">{error}</p>}<div className="grid gap-4 sm:grid-cols-3">{labels.map((label, group) => <fieldset key={label} className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800"><legend className="font-semibold">{label}</legend>{["Read", "Write", "Execute"].map((permission, i) => <label key={permission} className="mt-2 flex min-h-11 items-center gap-2"><input type="checkbox" checked={bits[group][i]} onChange={e => { const next = bits.map(row => [...row]); next[group][i] = e.target.checked; setBits(next); setInput(modeValue(next, special)); setError(""); clearCopyFeedback(); }} className="accent-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" />{permission}</label>)}</fieldset>)}</div><fieldset className="flex flex-wrap gap-4"><legend className="mb-2 font-semibold">Special bits</legend>{["Setuid", "Setgid", "Sticky"].map((name, i) => <label key={name} className="flex min-h-11 items-center gap-2"><input type="checkbox" checked={special[i]} onChange={e => { const next = [...special]; next[i] = e.target.checked; setSpecial(next); setInput(modeValue(bits, next)); setError(""); clearCopyFeedback(); }} className="accent-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" />{name}</label>)}</fieldset><div className="grid gap-3 sm:grid-cols-2">{!error && <><Result label="Octal mode" value={special.some(Boolean) ? mode : mode.slice(1)} onCopy={() => copy(special.some(Boolean) ? mode : mode.slice(1), "Octal mode")} /><Result label="Symbolic mode" value={sym} onCopy={() => copy(sym, "Symbolic mode")} /><Result label="Command example (not executed)" value={`chmod ${mode}`} onCopy={() => copy(`chmod ${mode}`, "Command")} /></>}</div>{copied && <p role="status" aria-live="polite" className="text-sm text-violet-600 dark:text-violet-400">{copied}</p>}<div className="text-sm text-gray-600 dark:text-gray-400"><p className="font-semibold">Common examples (not universal security advice)</p><p>644 — common file mode; 755 — common directory mode.</p></div></section><div className="mt-10"><RelatedTools currentPath="/chmod-calculator" /></div></main>;
}
function Result({ label, value, onCopy }: { label: string; value: string; onCopy: () => void }) { return <div className="rounded-lg border p-3"><p className="text-sm text-gray-600 dark:text-gray-400">{label}</p><code className="block break-all font-mono font-semibold">{value}</code><button type="button" onClick={onCopy} className="mt-2 min-h-11 rounded-sm px-2 text-sm text-violet-600 dark:text-violet-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2">Copy {label.toLowerCase()}</button></div>; }
export {};
