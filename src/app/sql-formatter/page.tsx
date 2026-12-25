"use client";

import { useState } from "react";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

type Token = { value: string; kind: "word" | "string" | "comment" | "quoted" | "symbol" };
const MAX_SQL_INPUT_LENGTH = 200_000;
const keywordSet = new Set("SELECT FROM WHERE JOIN LEFT RIGHT FULL INNER OUTER CROSS ON GROUP BY ORDER HAVING LIMIT OFFSET UNION ALL DISTINCT INSERT INTO VALUES UPDATE SET DELETE CREATE ALTER DROP TABLE AS CASE WHEN THEN ELSE END IS NULL NOT AND OR IN LIKE BETWEEN EXISTS WITH RETURNING ASC DESC".split(" "));

function tokenize(sql: string): Token[] {
  const tokens: Token[] = [];
  let index = 0;
  while (index < sql.length) {
    const char = sql[index];
    if (/\s/.test(char)) { index++; continue; }
    if (sql.startsWith("--", index)) {
      const newline = sql.slice(index).search(/[\r\n]/);
      const end = newline < 0 ? sql.length : index + newline;
      tokens.push({ value: sql.slice(index, end), kind: "comment" }); index = end; continue;
    }
    if (sql.startsWith("/*", index)) {
      const close = sql.indexOf("*/", index + 2);
      if (close < 0) throw new Error("Unterminated block comment; input was not changed.");
      const end = close + 2;
      tokens.push({ value: sql.slice(index, end), kind: "comment" }); index = end; continue;
    }
    if (char === "'" || char === '"' || char === "`" || char === "[") {
      const closeChar = char === "[" ? "]" : char;
      let end = index + 1;
      let closed = false;
      while (end < sql.length) {
        if (sql[end] === closeChar) {
          if (sql[end + 1] === closeChar) { end += 2; continue; }
          end++; closed = true; break;
        }
        if (char === "'" && sql[end] === "\\" && end + 1 < sql.length) end += 2;
        else end++;
      }
      if (!closed) throw new Error("Unterminated quoted value; input was not changed.");
      tokens.push({ value: sql.slice(index, end), kind: char === "'" ? "string" : "quoted" }); index = end; continue;
    }
    if (/[(),;]/.test(char)) { tokens.push({ value: char, kind: "symbol" }); index++; continue; }
    let end = index + 1;
    while (end < sql.length && !/\s|[(),;]/.test(sql[end]) && !sql.startsWith("--", end) && !sql.startsWith("/*", end)) end++;
    tokens.push({ value: sql.slice(index, end), kind: "word" }); index = end;
  }
  return tokens;
}

function formatSql(sql: string, width: number, casing: string): string {
  if (sql.length > MAX_SQL_INPUT_LENGTH) throw new Error("Input is limited to 200,000 characters.");
  const tokens = tokenize(sql.trim());
  if (!tokens.length) throw new Error("Enter SQL to format.");
  const lines: string[] = [];
  let current = "";
  let depth = 0;
  const pad = () => " ".repeat(depth * width);
  const flush = () => { if (current.trim()) lines.push(pad() + current.trim()); current = ""; };
  const append = (value: string) => { if (current && !current.endsWith(" ") && !current.endsWith("(")) current += " "; current += value; };
  const transform = (value: string) => casing === "upper" && keywordSet.has(value.toUpperCase()) ? value.toUpperCase() : casing === "lower" && keywordSet.has(value.toUpperCase()) ? value.toLowerCase() : value;
  const pairClauses = new Set(["GROUP BY", "ORDER BY", "LEFT JOIN", "RIGHT JOIN", "FULL JOIN", "INNER JOIN", "OUTER JOIN", "CROSS JOIN", "UNION ALL", "INSERT INTO", "DELETE FROM"]);
  const tripleClauses = new Set(["LEFT OUTER JOIN", "RIGHT OUTER JOIN", "FULL OUTER JOIN"]);
  const singleClauses = new Set(["SELECT", "FROM", "WHERE", "JOIN", "ON", "HAVING", "LIMIT", "OFFSET", "UNION", "UPDATE", "VALUES", "SET", "RETURNING"]);
  for (let index = 0; index < tokens.length; index++) {
    const token = tokens[index];
    if (token.kind === "comment") { flush(); lines.push(pad() + token.value); continue; }
    if (token.kind === "string" || token.kind === "quoted") { append(token.value); continue; }
    if (token.kind === "word") {
      const upper = token.value.toUpperCase();
      const previousWord = tokens[index - 1]?.kind === "word" ? tokens[index - 1].value.toUpperCase() : "";
      const previousTwoWords = tokens[index - 2]?.kind === "word" && tokens[index - 1]?.kind === "word"
        ? `${tokens[index - 2].value.toUpperCase()} ${tokens[index - 1].value.toUpperCase()}`
        : "";
      const triple = `${previousTwoWords} ${upper}`;
      if (tripleClauses.has(triple)) {
        const suffix = previousTwoWords;
        if (current.trim().toUpperCase().endsWith(suffix)) current = current.trimEnd().slice(0, -suffix.length).trimEnd();
        flush();
        current = `${transform(tokens[index - 2]!.value)} ${transform(tokens[index - 1]!.value)} ${transform(token.value)}`;
        flush();
        continue;
      }
      const pair = `${previousWord} ${upper}`;
      if (pairClauses.has(pair)) {
        const previous = tokens[index - 1];
        if (current.trim().toUpperCase().endsWith(previousWord)) {
          current = current.trimEnd().slice(0, -previousWord.length).trimEnd();
        } else if (lines.at(-1)?.trimEnd().toUpperCase().endsWith(previousWord)) {
          lines.pop();
        }
        flush(); current = `${transform(previous!.value)} ${transform(token.value)}`; flush(); continue;
      }
      if (singleClauses.has(upper)) { flush(); current = transform(token.value); flush(); continue; }
      if (upper === "AND" || upper === "OR") { flush(); current = transform(token.value); continue; }
      append(transform(token.value)); continue;
    }
    if (token.value === ",") { current = current.trimEnd() + ","; flush(); continue; }
    if (token.value === "(") { append("("); if (tokens[index + 1]?.kind === "word" && tokens[index + 1].value.toUpperCase() === "SELECT") { flush(); depth++; } continue; }
    if (token.value === ")") { flush(); depth = Math.max(0, depth - 1); current = ")"; continue; }
    if (token.value === ";") { current = current.trimEnd() + ";"; flush(); continue; }
  }
  flush();
  return lines.join("\n");
}

export default function SqlFormatter() {
  const [input, setInput] = useState("SELECT u.id, u.name FROM users u JOIN teams t ON t.id = u.team_id WHERE u.active = 1 AND u.name <> 'A;B' ORDER BY u.name;");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [width, setWidth] = useState(2);
  const [casing, setCasing] = useState("upper");
  const [notice, setNotice] = useState("");
  const invalidate = () => { setOutput(""); setError(""); setNotice(""); };
  const format = () => { try { setOutput(formatSql(input, width, casing)); setError(""); setNotice(""); } catch (e) { setOutput(""); setError(e instanceof Error ? e.message : "Unable to format SQL."); } };
  const copy = async () => { try { await navigator.clipboard.writeText(output); setNotice("Copied to clipboard."); } catch { setNotice("Copy was not available in this browser."); } };

  return <main className="container mx-auto max-w-5xl px-4 py-12">
    <header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">SQL Formatter</h1><p className="text-gray-600 dark:text-gray-400">Format common SQL text locally. Nothing is executed or sent anywhere.</p><PrivacyBadge localProcessing /></header>
    <section className="rounded-2xl border bg-white p-5 dark:bg-gray-900">
      <div className="flex flex-wrap gap-4"><label>Indentation<select value={width} onChange={e => { setWidth(Number(e.target.value)); invalidate(); }} className="ml-2 min-h-11 max-w-full rounded-lg border bg-gray-50 p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-gray-800"><option value={2}>2 spaces</option><option value={4}>4 spaces</option></select></label><label>Keywords<select value={casing} onChange={e => { setCasing(e.target.value); invalidate(); }} className="ml-2 min-h-11 max-w-full rounded-lg border bg-gray-50 p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-gray-800"><option value="upper">Uppercase</option><option value="lower">Lowercase</option><option value="preserve">Preserve</option></select></label></div>
      <div className="mt-4 grid min-w-0 gap-4 md:grid-cols-2"><label className="min-w-0 font-medium">SQL input<textarea aria-label="SQL input" value={input} maxLength={MAX_SQL_INPUT_LENGTH} aria-invalid={!!error} aria-describedby={error ? "sql-format-error" : undefined} onChange={e => { setInput(e.target.value); invalidate(); }} rows={16} spellCheck={false} className="mt-2 block min-h-11 min-w-0 w-full max-w-full rounded-lg border bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-gray-800" /><span className="mt-1 block text-xs font-normal text-gray-500 dark:text-gray-400">{input.length.toLocaleString()} / {MAX_SQL_INPUT_LENGTH.toLocaleString()} characters</span></label><label className="min-w-0 font-medium">Formatted SQL<textarea aria-label="Formatted SQL" readOnly value={output} rows={16} className="mt-2 block min-h-11 min-w-0 w-full max-w-full rounded-lg border bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-gray-800" /></label></div>
      {error && <p id="sql-format-error" role="alert" className="mt-3 text-red-600 dark:text-red-400">{error}</p>}{notice && <p className="mt-3 text-green-700 dark:text-green-300" role="status">{notice}</p>}
      <div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={format} className="min-h-11 rounded-lg bg-primary-600 px-5 py-2 font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">Format SQL</button><button type="button" onClick={copy} disabled={!output} className="min-h-11 rounded-lg border px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:opacity-50">Copy output</button><button type="button" onClick={() => { setInput(""); setOutput(""); setError(""); setNotice(""); }} className="min-h-11 rounded-lg border px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">Clear</button></div>
      <p className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-400">This is a conservative text formatter, not a SQL validator, sanitizer, optimizer or database client. It preserves quoted values and comments; vendor-specific syntax may not be fully formatted.</p>
    </section>
    <div className="mt-10"><RelatedTools currentPath="/sql-formatter" /></div>
  </main>;
}
