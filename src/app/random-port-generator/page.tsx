"use client";
import { useRef, useState } from "react";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
type Range = { start: number; end: number };
const MAX_EXCLUSION_LENGTH = 20000;
function parseExclusions(text: string): Range[] | string {
  if (text.length > MAX_EXCLUSION_LENGTH) return `Exclusion list must be ${MAX_EXCLUSION_LENGTH} characters or fewer.`;
  if (!text.trim()) return [];
  const ranges: Range[] = [];
  for (const token of text.split(",")) {
    const part = token.trim();
    if (!part) return "Exclusion list contains an empty item.";
    const match = /^(\d+)(?:\s*-\s*(\d+))?$/.exec(part);
    if (!match) return `Invalid exclusion: ${part}`;
    const start = Number(match[1]), end = match[2] === undefined ? start : Number(match[2]);
    if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end > 65535) return "Excluded ports must be integers from 1 to 65535.";
    if (start > end) return `Exclusion range ${part} is reversed.`;
    ranges.push({ start, end });
  }
  return ranges;
}
function secureIndex(maxExclusive: number) {
  if (globalThis.isSecureContext !== true || !globalThis.crypto?.getRandomValues) throw new Error("Secure Web Crypto is unavailable in this browser context.");
  const space = 0x100000000;
  const limit = Math.floor(space / maxExclusive) * maxExclusive;
  const value = new Uint32Array(1);
  do { crypto.getRandomValues(value); } while (value[0] >= limit);
  return value[0] % maxExclusive;
}
export default function RandomPortGenerator() {
  const [min, setMin] = useState("49152"), [max, setMax] = useState("65535"), [count, setCount] = useState("5"), [excluded, setExcluded] = useState("");
  const [protocol, setProtocol] = useState<"TCP" | "UDP">("TCP");
  const [ports, setPorts] = useState<number[]>([]), [error, setError] = useState(""), [status, setStatus] = useState("");
  const copyRequest = useRef(0);
  function invalidate() { copyRequest.current++; setPorts([]); setError(""); setStatus(""); }
  function generate() {
    copyRequest.current++;
    setStatus("");
    const lo = Number(min), hi = Number(max), quantity = Number(count);
    if (![min, max, count].every(v => /^\d+$/.test(v)) || !Number.isInteger(lo) || !Number.isInteger(hi) || !Number.isInteger(quantity) || lo < 1 || hi > 65535 || lo > hi || quantity < 1 || quantity > 65535) {
      setError("Enter integer bounds from 1–65535 with minimum ≤ maximum, and a positive quantity."); setPorts([]); setStatus(""); return;
    }
    const parsed = parseExclusions(excluded);
    if (typeof parsed === "string") { setError(parsed); setPorts([]); setStatus(""); return; }
    const available: number[] = [];
    const merged: Range[] = [];
    for (const range of [...parsed].sort((a, b) => a.start - b.start || a.end - b.end)) {
      const previous = merged[merged.length - 1];
      if (previous && range.start <= previous.end + 1) previous.end = Math.max(previous.end, range.end);
      else merged.push({ ...range });
    }
    let exclusionIndex = 0;
    for (let port = lo; port <= hi; port++) {
      while (exclusionIndex < merged.length && merged[exclusionIndex].end < port) exclusionIndex++;
      if (exclusionIndex >= merged.length || port < merged[exclusionIndex].start) available.push(port);
    }
    if (!available.length) { setError("All ports in the selected range are excluded."); setPorts([]); setStatus(""); return; }
    try {
      const amount = Math.min(quantity, available.length);
      for (let i = 0; i < amount; i++) { const j = i + secureIndex(available.length - i); [available[i], available[j]] = [available[j], available[i]]; }
      setError(""); setPorts(available.slice(0, amount)); setStatus(amount < quantity ? `Only ${amount} eligible unique port(s) were available; generated ${amount}.` : "");
    } catch (e) { setError(e instanceof Error ? e.message : "Secure random generation failed."); setPorts([]); setStatus(""); }
  }
  async function copy(value: string) {
    const request = ++copyRequest.current;
    setStatus("");
    try { await navigator.clipboard.writeText(value); if (request === copyRequest.current) setStatus("Copied to clipboard."); }
    catch { if (request === copyRequest.current) setStatus("Clipboard is unavailable; select and copy manually."); }
  }
  return <main className="container mx-auto max-w-3xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">Random Port Generator</h1><p className="text-gray-600 dark:text-gray-400">Generate candidate port numbers using secure browser randomness. Port numbers are not checked for availability.</p><PrivacyBadge localProcessing /></header><section className="space-y-5 rounded-2xl border bg-white p-6 dark:bg-gray-900"><fieldset className="grid gap-4 sm:grid-cols-3"><legend className="mb-2 font-semibold">Candidate range and quantity</legend><label>Minimum<input type="number" min="1" max="65535" value={min} onChange={e => { setMin(e.target.value); invalidate(); }} className="mt-2 block w-full rounded border bg-gray-50 p-3 dark:bg-gray-800" /></label><label>Maximum<input type="number" min="1" max="65535" value={max} onChange={e => { setMax(e.target.value); invalidate(); }} className="mt-2 block w-full rounded border bg-gray-50 p-3 dark:bg-gray-800" /></label><label>Quantity<input type="number" min="1" max="65535" value={count} onChange={e => { setCount(e.target.value); invalidate(); }} className="mt-2 block w-full rounded border bg-gray-50 p-3 dark:bg-gray-800" /></label></fieldset><button type="button" onClick={() => { setMin("49152"); setMax("65535"); invalidate(); }} className="text-sm text-violet-600">Use dynamic/private range (49152–65535)</button><label className="block">Excluded ports and ranges (comma-separated)<input maxLength={MAX_EXCLUSION_LENGTH} value={excluded} onChange={e => { setExcluded(e.target.value); invalidate(); }} placeholder="3000,8080,9000-9010" className="mt-2 block w-full rounded border bg-gray-50 p-3 dark:bg-gray-800" /><span className="mt-1 block text-sm text-gray-500">Maximum {MAX_EXCLUSION_LENGTH.toLocaleString()} characters.</span></label><label className="block">Protocol label<select value={protocol} onChange={e => { setProtocol(e.target.value as "TCP" | "UDP"); invalidate(); }} className="mt-2 block rounded border bg-gray-50 p-3 dark:bg-gray-800"><option>TCP</option><option>UDP</option></select></label><p className="text-sm text-gray-500">The TCP/UDP label is descriptive only. The same number may be used by either protocol.</p><button type="button" onClick={generate} className="rounded-full bg-violet-600 px-5 py-2 text-white">Generate ports</button>{error && <p role="alert" className="text-red-600">{error}</p>}{ports.length > 0 && <div className="space-y-3"><p className="font-medium">{protocol} candidate port numbers</p><ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">{ports.map((port, i) => <li key={`${port}-${i}`} className="flex items-center justify-between gap-3 rounded bg-gray-50 p-3 dark:bg-gray-800"><span className="font-mono">{port}</span><button type="button" onClick={() => void copy(String(port))} aria-label={`Copy ${protocol} port ${port}`} className="shrink-0 text-sm text-violet-600">Copy</button></li>)}</ol><button type="button" onClick={() => void copy(ports.join("\n"))} className="text-violet-600">Copy list</button></div>}{status && <p role="status" aria-live="polite" className="text-sm text-violet-600">{status}</p>}</section><div className="mt-10"><RelatedTools currentPath="/random-port-generator" /></div></main>;
}
export {};
