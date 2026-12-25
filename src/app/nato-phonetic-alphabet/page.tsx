"use client";
import { useMemo, useState } from "react";
const MAX = 2000;
const LETTERS = ["Alpha", "Bravo", "Charlie", "Delta", "Echo", "Foxtrot", "Golf", "Hotel", "India", "Juliett", "Kilo", "Lima", "Mike", "November", "Oscar", "Papa", "Quebec", "Romeo", "Sierra", "Tango", "Uniform", "Victor", "Whiskey", "X-ray", "Yankee", "Zulu"];
const DIGITS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
function spellNato(text: string) {
  return Array.from(text.replace(/\r\n|\r/g, "\n"), char => {
    if (/^[A-Za-z]$/.test(char)) return LETTERS[char.toUpperCase().charCodeAt(0) - 65];
    if (/^[0-9]$/.test(char)) return DIGITS[Number(char)];
    if (char === " ") return "[space]";
    if (char === "\n") return "[line break]";
    if (char === "\t") return "[tab]";
    const code = `U+${char.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0")}`;
    const visible = /[\p{Cc}\p{Cf}\p{Zs}\p{Zl}\p{Zp}]/u.test(char) ? code : char;
    return `[unmapped: ${visible}]`;
  });
}
export default function Page() {
  const [text, setText] = useState("");
  const [lines, setLines] = useState(false);
  const [notice, setNotice] = useState("");
  const output = useMemo(() => spellNato(text).join(lines ? "\n" : " "), [text, lines]);
  async function copy() {
    try { await navigator.clipboard.writeText(output); setNotice("Copied to clipboard."); }
    catch { setNotice("Clipboard unavailable. Select and copy the result manually."); }
  }
  return <main className="mx-auto max-w-4xl px-4 py-10"><h1 className="text-3xl font-bold">NATO Phonetic Alphabet</h1><p className="mt-2 text-gray-600 dark:text-gray-300">Spell Latin letters and digits using common ICAO/NATO words. This is a text aid, not a certified communications tool. All processing stays in your browser.</p><section className="mt-6 min-w-0 space-y-4 rounded-xl border p-5"><label className="block min-w-0 font-medium">Text (maximum {MAX} UTF-16 units)<textarea maxLength={MAX} rows={5} value={text} onChange={e => { setText(e.target.value); setNotice(""); }} className="mt-2 block min-h-11 min-w-0 max-w-full w-full rounded border bg-transparent p-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:focus-visible:outline-violet-300" /></label><label className="flex min-h-11 items-center gap-2"><input type="checkbox" checked={lines} onChange={e => setLines(e.target.checked)} className="min-h-5 min-w-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:focus-visible:outline-violet-300" />Show one input character per line</label><label className="block min-w-0 font-medium">Spelling result<textarea readOnly rows={6} value={output} className="mt-2 block min-h-11 min-w-0 max-w-full w-full rounded border bg-gray-50 p-3 font-mono dark:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:focus-visible:outline-violet-300" /></label><div className="flex flex-wrap gap-2"><button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:focus-visible:outline-violet-300" disabled={!output} onClick={() => void copy()}>Copy result</button><button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:focus-visible:outline-violet-300" onClick={() => { setText(""); setNotice(""); }}>Clear</button><button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:focus-visible:outline-violet-300" onClick={() => setText("SOS 911!")}>Load example</button></div>{notice && <p role="status" aria-live="polite">{notice}</p>}<p className="text-sm text-gray-500 dark:text-gray-400">Unmapped characters are kept and marked, including punctuation, whitespace, accented letters and emoji. Standard spellings include Juliett and X-ray.</p></section></main>;
}
