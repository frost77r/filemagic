"use client";
import { useMemo, useRef, useState } from "react";

const MAX = 10_000;
function unicodePoints(text: string) {
  const items: { char: string; code: string; display: string }[] = [];
  for (let i = 0; i < text.length; i++) {
    const value = text.charCodeAt(i);
    if (value >= 0xd800 && value <= 0xdbff) {
      const next = text.charCodeAt(i + 1);
      if (!(next >= 0xdc00 && next <= 0xdfff)) throw new Error("Input contains an unpaired high surrogate.");
      i++;
    } else if (value >= 0xdc00 && value <= 0xdfff) throw new Error("Input contains an unpaired low surrogate.");
  }
  for (const char of text) {
    const point = char.codePointAt(0)!;
    const code = `U+${point.toString(16).toUpperCase().padStart(4, "0")}`;
    const display = char === " " ? "[space]" : /[\p{Cc}\p{Cf}\p{Zs}\p{Zl}\p{Zp}]/u.test(char) ? `[non-printing character ${code}]` : char;
    items.push({ char, code, display });
  }
  return items;
}

export default function Page() {
  const [text, setText] = useState("");
  const [showChars, setShowChars] = useState(true);
  const [notice, setNotice] = useState("");
  const copyRequest = useRef(0);
  const result = useMemo(() => {
    try { return { items: unicodePoints(text), error: "" }; }
    catch (cause) { return { items: [], error: cause instanceof Error ? cause.message : "Invalid Unicode input." }; }
  }, [text]);
  const output = result.items.map(item => item.code).join(" ");
  async function copy() {
    const request = ++copyRequest.current;
    setNotice("");
    try {
      await navigator.clipboard.writeText(output);
      if (request === copyRequest.current) setNotice("Copied code points to clipboard.");
    } catch {
      if (request === copyRequest.current) setNotice("Clipboard unavailable. Select and copy the result manually.");
    }
  }
  return <main className="mx-auto max-w-4xl px-4 py-10">
    <h1 className="text-3xl font-bold">Text to Unicode</h1>
    <p className="mt-2 text-gray-600 dark:text-gray-300">List each Unicode code point without normalization. Combining marks and joined emoji appear as separate code points.</p>
    <section className="mt-6 min-w-0 space-y-4 rounded-xl border border-gray-200 p-5 dark:border-gray-800">
      <label className="block min-w-0 font-medium">Text (maximum {MAX} UTF-16 units)<textarea maxLength={MAX} rows={5} value={text} onChange={event => { copyRequest.current++; setText(event.target.value); setNotice(""); }} className="mt-2 block min-h-11 min-w-0 max-w-full w-full rounded border bg-transparent p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600" /></label>
      <label className="flex min-h-11 items-center gap-2"><input type="checkbox" checked={showChars} onChange={event => setShowChars(event.target.checked)} className="h-5 w-5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" />Show each character beside its code point</label>
      {result.error ? <p role="alert" className="text-red-600 dark:text-red-400">{result.error}</p> : <><label className="block min-w-0 font-medium">Code points<textarea readOnly rows={4} value={output} className="mt-2 block min-h-11 min-w-0 max-w-full w-full rounded border bg-gray-50 p-3 font-mono dark:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600" /></label>{showChars && <ol tabIndex={0} aria-label="Characters and code points" className="max-h-64 min-w-0 max-w-full overflow-auto rounded border p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600">{result.items.map((item, index) => <li key={`${item.code}-${index}`} className="font-mono">{item.code} — {item.display}</li>)}</ol>}</>}
      <div className="flex flex-wrap gap-2"><button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 disabled:opacity-50" disabled={!output} onClick={() => void copy()}>Copy code points</button><button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600" onClick={() => { copyRequest.current++; setText(""); setNotice(""); }}>Clear</button><button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600" onClick={() => { copyRequest.current++; setText("A 中 😀 é é"); setNotice(""); }}>Load example</button></div>
      {notice && <p role="status" aria-live="polite" className="dark:text-gray-100">{notice}</p>}
      <p className="text-sm text-gray-500 dark:text-gray-400">No normalization is performed. A displayed character may contain multiple code points; lone UTF-16 surrogates are rejected.</p>
    </section>
  </main>;
}
