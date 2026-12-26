"use client";

import { useRef, useState } from "react";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";

/** Encode the 128 ULID bits as 26 Crockford Base32 characters without Number precision loss. */
function encodeUlid(timestamp: number, randomness: Uint8Array): string {
  if (!Number.isSafeInteger(timestamp) || timestamp < 0 || timestamp > 0xffffffffffff) throw new Error("Timestamp must fit in 48 bits.");
  if (randomness.length !== 10) throw new Error("Randomness must contain 80 bits.");
  const bytes = new Uint8Array(16);
  let time = timestamp;
  for (let i = 5; i >= 0; i -= 1) { bytes[i] = time & 0xff; time = Math.floor(time / 256); }
  bytes.set(randomness, 6);
  let output = "";
  let buffer = 0;
  // ULIDs have 130 encoded bits: two leading zero bits plus the 128-bit value.
  let bits = 2;
  for (const byte of bytes) {
    buffer = buffer * 256 + byte;
    bits += 8;
    while (bits >= 5) {
      bits -= 5;
      output += ALPHABET[Math.floor(buffer / 2 ** bits) & 31];
      buffer %= 2 ** bits;
    }
  }
  return output;
}

function timestampFromUlid(value: string): number {
  let timestamp = 0;
  for (const character of value.slice(0, 10)) {
    const digit = ALPHABET.indexOf(character);
    if (digit < 0) throw new Error("Invalid ULID character.");
    timestamp = timestamp * 32 + digit;
  }
  return Math.floor(timestamp / 4);
}

function makeUlid(): string {
  const webCrypto = globalThis.crypto;
  if (!webCrypto || typeof webCrypto.getRandomValues !== "function") {
    throw new Error("Secure Web Crypto is unavailable in this browser context.");
  }
  const randomness = webCrypto.getRandomValues(new Uint8Array(10));
  return encodeUlid(Date.now(), randomness);
}

export default function UlidGenerator() {
  const [count, setCount] = useState("5");
  const [results, setResults] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const copyRequest = useRef(0);

  function invalidateCopy() {
    copyRequest.current += 1;
    setStatus("");
  }

  function updateCount(value: string) {
    invalidateCopy();
    setCount(value);
    setResults([]);
    setError("");
  }

  function generate() {
    invalidateCopy();
    const quantity = Number(count);
    if (!/^[0-9]+$/.test(count) || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      setError("Enter a whole number from 1 to 20."); setResults([]); return;
    }
    try { setError(""); setResults(Array.from({ length: quantity }, makeUlid)); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Secure random generation failed."); setResults([]); }
  }

  async function copy(value: string) {
    const request = ++copyRequest.current;
    setStatus("");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(value);
      if (request === copyRequest.current) setStatus("Copied to clipboard.");
    } catch {
      if (request === copyRequest.current) setStatus("Clipboard is unavailable; select and copy manually.");
    }
  }

  return <main className="container mx-auto max-w-3xl px-4 py-12">
    <header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">ULID Generator</h1><p className="text-gray-600 dark:text-gray-400">Create uppercase 26-character ULIDs in your browser using the current millisecond and secure randomness.</p><PrivacyBadge localProcessing /></header>
    <section className="space-y-5 rounded-2xl border bg-white p-6 dark:bg-gray-900">
      <label className="block font-medium">Number to generate (1–20)<input aria-label="Number of ULIDs" type="number" min="1" max="20" value={count} onChange={e => updateCount(e.target.value)} className="mt-2 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900" /></label>
      <button type="button" onClick={generate} className="min-h-11 rounded-full bg-violet-600 px-5 py-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900">Generate ULIDs</button>
      {error && <p role="alert" className="text-red-600 dark:text-red-400">{error}</p>}
      {results.length > 0 && <><ul className="space-y-2">{results.map((result, index) => <li key={`${result}-${index}`} className="flex flex-wrap items-center justify-between gap-3 rounded bg-gray-50 p-3 dark:bg-gray-800"><div className="min-w-0"><code className="break-all font-mono">{result}</code><p className="text-xs text-gray-600 dark:text-gray-400">Timestamp: {new Date(timestampFromUlid(result)).toISOString()} · first 10 characters encode milliseconds · last 16: random data</p></div><button type="button" onClick={() => void copy(result)} aria-label={`Copy ULID ${index + 1}`} className="min-h-11 shrink-0 rounded px-3 text-sm text-violet-600 dark:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900">Copy</button></li>)}</ul><button type="button" onClick={() => void copy(results.join("\n"))} className="min-h-11 rounded px-3 text-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900">Copy all</button></>}
      {status && <p role="status" aria-live="polite" className="text-sm text-violet-600 dark:text-violet-300">{status}</p>}
      <p className="text-sm text-gray-600 dark:text-gray-400">The clock comes from this browser and is not an accuracy guarantee. Batch values from the same millisecond are not promised to be monotonic, and global uniqueness is not guaranteed.</p>
    </section><div className="mt-10"><RelatedTools currentPath="/ulid-generator" /></div>
  </main>;
}
export {};
