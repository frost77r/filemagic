"use client";
import { useMemo, useRef, useState } from "react";

const MAX = 10_000;
const MAX_BINARY_INPUT = MAX * 36;

function encode(text: string, joined: boolean) {
  for (let i = 0; i < text.length; i++) {
    const value = text.charCodeAt(i);
    if (value >= 0xd800 && value <= 0xdbff) {
      const next = text.charCodeAt(i + 1);
      if (!(next >= 0xdc00 && next <= 0xdfff)) throw new Error("Input contains an unpaired high surrogate.");
      i++;
    } else if (value >= 0xdc00 && value <= 0xdfff) throw new Error("Input contains an unpaired low surrogate.");
  }
  return Array.from(new TextEncoder().encode(text), byte => byte.toString(2).padStart(8, "0")).join(joined ? "" : " ");
}

function decodeBinary(value: string) {
  if (!value) return "";
  if (/[^01 ]/.test(value) || value.startsWith(" ") || value.endsWith(" ")) throw new Error("Use only binary digits with no leading or trailing spaces.");
  let groups: string[];
  if (value.includes(" ")) {
    if (!/^[01]+(?: +[01]+)*$/.test(value)) throw new Error("Use spaces only between binary groups.");
    groups = value.split(/ +/);
  } else {
    if (value.length % 8 !== 0) throw new Error("Continuous binary input must contain a multiple of 8 bits.");
    groups = value.match(/.{8}/g) ?? [];
  }
  if (groups.some(group => !/^[01]{8}$/.test(group))) throw new Error("Every binary group must contain exactly 8 bits.");
  return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(Uint8Array.from(groups, group => parseInt(group, 2)));
}

export default function Page() {
  const [text, setText] = useState("");
  const [binary, setBinary] = useState("");
  const [joined, setJoined] = useState(false);
  const [decoded, setDecoded] = useState("");
  const [didDecode, setDidDecode] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const copyRequest = useRef(0);
  const encoded = useMemo(() => {
    try { return { output: encode(text, joined), error: "" }; }
    catch (cause) { return { output: "", error: cause instanceof Error ? cause.message : "Invalid text input." }; }
  }, [text, joined]);
  async function copy(value: string) {
    const request = ++copyRequest.current;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(value);
      if (request === copyRequest.current) setNotice("Copied to clipboard.");
    } catch {
      if (request === copyRequest.current) setNotice("Clipboard unavailable. Select and copy the result manually.");
    }
  }
  function invalidateCopyNotice() {
    copyRequest.current += 1;
    setNotice("");
  }
  function decode() {
    try { setDecoded(decodeBinary(binary)); setError(""); setDidDecode(true); }
    catch (cause) { setDecoded(""); setDidDecode(false); setError(cause instanceof Error ? cause.message : "Invalid binary input."); }
  }
  return <main className="mx-auto max-w-4xl px-4 py-10">
    <h1 className="text-3xl font-bold">Text to Binary</h1>
    <p className="mt-2 text-gray-600 dark:text-gray-300">Convert text to UTF-8 bytes as 8-bit binary groups. Processing stays in this browser.</p>
    <section className="mt-6 min-w-0 space-y-4 rounded-xl border p-5">
      <label className="block min-w-0 font-medium">Text (maximum {MAX} UTF-16 units)<textarea maxLength={MAX} rows={5} value={text} onChange={event => { invalidateCopyNotice(); setText(event.target.value); }} className="mt-2 block min-w-0 w-full max-w-full rounded border bg-transparent p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" /></label>
      {encoded.error && <p role="alert" className="text-red-600 dark:text-red-400">{encoded.error}</p>}
      <label className="flex min-h-11 items-center gap-2"><input type="checkbox" checked={joined} onChange={event => { invalidateCopyNotice(); setJoined(event.target.checked); }} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950" />Join groups without spaces</label>
      <label className="block min-w-0 font-medium">UTF-8 binary output<textarea readOnly rows={5} value={encoded.output} className="mt-2 block min-w-0 w-full max-w-full rounded border bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800" /></label>
      <div className="flex flex-wrap gap-2"><button type="button" className="min-h-11 rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" disabled={!encoded.output || !!encoded.error} onClick={() => void copy(encoded.output)}>Copy output</button><button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" onClick={() => { invalidateCopyNotice(); setText(""); setBinary(""); setDecoded(""); setDidDecode(false); setError(""); }}>Clear</button><button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" onClick={() => { invalidateCopyNotice(); setText("Hi 😀"); }}>Load example</button></div>
      <label className="block min-w-0 font-medium">Binary to decode (maximum {MAX_BINARY_INPUT} characters)<textarea maxLength={MAX_BINARY_INPUT} rows={3} value={binary} onChange={event => { invalidateCopyNotice(); setBinary(event.target.value); setError(""); setDecoded(""); setDidDecode(false); }} className="mt-2 block min-w-0 w-full max-w-full rounded border bg-transparent p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" /></label>
      <button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" onClick={decode}>Decode UTF-8</button>
      {error && <p role="alert" className="text-red-600 dark:text-red-400">{error}</p>}
      {didDecode && <div className="min-w-0 space-y-2"><label className="block min-w-0 font-medium">Decoded text<textarea readOnly rows={3} value={decoded} placeholder="(empty text)" className="mt-2 block min-w-0 w-full max-w-full rounded border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800" /></label><button type="button" className="min-h-11 rounded border px-4 py-2 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" disabled={!decoded} onClick={() => void copy(decoded)}>Copy decoded text</button></div>}
      {notice && <p role="status" aria-live="polite" className="dark:text-gray-100">{notice}</p>}
      <p className="text-sm text-gray-600 dark:text-gray-400">UTF-8 uses multiple bytes for some characters; this is not one byte per JavaScript character. Unpaired surrogates are rejected rather than silently replaced.</p>
    </section>
  </main>;
}
