"use client";
import { useRef, useState } from "react";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

function decimal(text: string) {
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text.trim())) return null;
  const value = Number(text);
  return Number.isFinite(value) ? value : null;
}

function format(value: number, digits: number) {
  if (Object.is(value, -0)) value = 0;
  const normalized = Number(value.toFixed(digits));
  return Object.is(normalized, -0) ? "0" : normalized.toFixed(digits);
}

function percentOf(value: number, percent: number) {
  // Divide the larger-magnitude operand first to avoid avoidable overflow or underflow.
  return Math.abs(value) >= Math.abs(percent)
    ? (value / 100) * percent
    : (percent / 100) * value;
}

function CalculatorCard({
  title,
  labels,
  formula,
  compute,
  digits,
  onCopy,
  validPrecision,
  onInputChange,
}: {
  title: string;
  labels: string[];
  formula: string;
  compute: (values: number[]) => number | string | null;
  digits: number;
  onCopy: (value: string) => void;
  validPrecision: boolean;
  onInputChange: () => void;
}) {
  const [inputs, setInputs] = useState(labels.map(() => ""));
  const values = inputs.map(decimal);
  const result = values.every((value) => value !== null) ? compute(values as number[]) : null;
  const text = typeof result === "number" ? format(result, digits) : result;
  const suffix = title === "X percent of Y" ? "" : "%";

  return (
    <article className="space-y-4 rounded-xl border p-4">
      <h2 className="text-lg font-bold">{title}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {labels.map((label, index) => (
          <label key={label}>
            {label}
            <input
              inputMode="decimal"
              value={inputs[index]}
              onChange={(event) => { onInputChange(); setInputs((old) => old.map((value, i) => i === index ? event.target.value : value)); }}
              className="mt-2 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900"
            />
          </label>
        ))}
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400">Formula: {formula}</p>
      {inputs.some((value) => value !== "") && (
        !validPrecision ? (
          <p role="alert" className="text-red-600 dark:text-red-400">Choose a whole number of decimal places from 0 to 6.</p>
        ) : !values.every((value) => value !== null) ? (
          <p role="alert" className="text-red-600 dark:text-red-400">Enter a finite decimal in each field.</p>
        ) : result === null ? (
          <p role="alert" className="text-red-600 dark:text-red-400">This result is undefined when the denominator or starting value is zero.</p>
        ) : typeof result === "string" ? (
          <p role="alert" className="text-red-600 dark:text-red-400">The calculation overflowed; use smaller values.</p>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded bg-gray-50 p-3 dark:bg-gray-800">
            <output aria-live="polite" className="min-w-0 break-all font-mono font-semibold">{text}{suffix}</output>
            <button type="button" onClick={() => onCopy(`${text}${suffix}`)} className="min-h-11 shrink-0 rounded px-2 text-sm text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:text-violet-300 dark:focus-visible:ring-offset-gray-900">Copy result</button>
          </div>
        )
      )}
    </article>
  );
}

export default function PercentageCalculator() {
  const [precision, setPrecision] = useState("2");
  const [status, setStatus] = useState("");
  const copyRequest = useRef(0);
  const validPrecision = /^\d$/.test(precision) && Number(precision) <= 6;
  const digits = validPrecision ? Number(precision) : 2;

  const invalidateCopy = () => {
    copyRequest.current += 1;
    setStatus("");
  };

  async function copy(value: string) {
    const request = ++copyRequest.current;
    setStatus("");
    try {
      await navigator.clipboard.writeText(value);
      if (request === copyRequest.current) setStatus("Copied to clipboard.");
    } catch {
      if (request === copyRequest.current) setStatus("Clipboard is unavailable; select and copy manually.");
    }
  }

  const safe = (compute: (values: number[]) => number) => (values: number[]) => {
    const result = compute(values);
    return Number.isFinite(result) ? result : "Overflow: use smaller values.";
  };
  const change = ([start, end]: number[]) => {
    if (start === 0) return null;
    // The sign split retains cross-zero results while avoiding subtraction overflow for large same-sign operands.
    return safe(() => ((start < 0) !== (end < 0) ? end / start - 1 : (end - start) / start) * 100)([start, end]);
  };

  return (
    <main className="container mx-auto max-w-3xl px-4 py-12">
      <header className="mb-8 text-center">
        <h1 className="mb-3 text-4xl font-extrabold">Percentage Calculator</h1>
        <p className="text-gray-600 dark:text-gray-400">Calculate percentages and percentage change. Percentage change is not percentage-point change.</p>
        <PrivacyBadge localProcessing />
      </header>
      <section className="space-y-5 rounded-2xl border bg-white p-6 dark:bg-gray-900">
        <label className="block">Decimal places (0–6)
          <input type="number" min="0" max="6" value={precision} onChange={(event) => { setPrecision(event.target.value); invalidateCopy(); }} className="mt-2 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" />
        </label>
        {!validPrecision && <p role="alert" className="text-red-600 dark:text-red-400">Choose a whole number of decimal places from 0 to 6.</p>}
        <CalculatorCard title="X percent of Y" labels={["Value Y", "Percent X"]} formula="Y × (X / 100)" compute={safe(([y, x]) => percentOf(y, x))} digits={digits} onCopy={copy} onInputChange={invalidateCopy} validPrecision={validPrecision} />
        <CalculatorCard title="A is what percent of B?" labels={["Value A", "Value B"]} formula="(A / B) × 100" compute={([a, b]) => b === 0 ? null : safe(([x, y]) => x / y * 100)([a, b])} digits={digits} onCopy={copy} onInputChange={invalidateCopy} validPrecision={validPrecision} />
        <CalculatorCard title="Percentage change" labels={["Starting value X", "Final value Y"]} formula="((Y − X) / X) × 100" compute={change} digits={digits} onCopy={copy} onInputChange={invalidateCopy} validPrecision={validPrecision} />
        <p className="text-sm text-gray-600 dark:text-gray-400">Percentage change measures relative change from a starting value. Percentage points are the direct difference between percentages. Inputs may be negative or exceed 100%; no currency or unit is assumed.</p>
        {status && <p role="status" aria-live="polite" className="text-sm text-violet-600 dark:text-violet-300">{status}</p>}
      </section>
      <div className="mt-10"><RelatedTools currentPath="/percentage-calculator" /></div>
    </main>
  );
}

export {};
