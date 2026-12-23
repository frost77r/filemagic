export type TomlValue = string | number | boolean | TomlValue[] | { [key: string]: TomlValue };

type ObjectValue = { [key: string]: TomlValue };

function fail(message: string, line: number): never { throw new Error(`TOML line ${line}: ${message}`); }
function stripComment(line: string): string { let quote = ""; for (let i = 0; i < line.length; i++) { const c = line[i]; if (quote) { if (c === quote && line[i - 1] !== "\\") quote = ""; } else if (c === '"' || c === "'") quote = c; else if (c === "#") return line.slice(0, i); } return line; }
function splitTop(text: string, separator: string): string[] { const result: string[] = []; let start = 0, depth = 0, quote = ""; for (let i = 0; i < text.length; i++) { const c = text[i]; if (quote) { if (c === quote && text[i - 1] !== "\\") quote = ""; } else if (c === '"' || c === "'") quote = c; else if (c === '[' || c === '{') depth++; else if (c === ']' || c === '}') depth--; else if (c === separator && depth === 0) { result.push(text.slice(start, i)); start = i + 1; } } result.push(text.slice(start)); return result; }
function unquoteKey(key: string, line: number): string { const value = key.trim(); if (!value) return fail("empty key", line); if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) { if (value[0] === '"') { try { return JSON.parse(value) as string; } catch { fail("invalid quoted key", line); } } return value.slice(1, -1); } if (!/^[A-Za-z0-9_-]+$/.test(value)) fail(`invalid key: ${value}`, line); return value; }
function setPath(root: ObjectValue, path: string[], value: TomlValue, line: number): void { let target = root; for (const key of path.slice(0, -1)) { const current = target[key]; if (current === undefined) target[key] = {}; else if (typeof current !== "object" || Array.isArray(current)) fail(`key conflicts with table: ${key}`, line); target = target[key] as ObjectValue; } const last = path[path.length - 1]; if (!last || last in target) fail(`duplicate key: ${path.join(".")}`, line); target[last] = value; }
function objectAt(root: ObjectValue, path: string[], line: number): ObjectValue { let target = root; for (const key of path) { const current = target[key]; if (current === undefined) target[key] = {}; else if (typeof current !== "object" || Array.isArray(current)) fail(`key conflicts with table: ${key}`, line); target = target[key] as ObjectValue; } return target; }
function parseValue(text: string, line: number): TomlValue { const value = text.trim(); if (!value) fail("missing value", line); if (value.startsWith('"')) { if (!value.endsWith('"')) fail("unterminated string", line); try { return JSON.parse(value) as string; } catch { fail("invalid string", line); } } if (value.startsWith("'")) { if (!value.endsWith("'")) fail("unterminated literal string", line); return value.slice(1, -1); } if (value === "true" || value === "false") return value === "true"; if (value.startsWith("[") && value.endsWith("]")) { const inside = value.slice(1, -1).trim(); return inside ? splitTop(inside, ",").map(item => parseValue(item, line)) : []; } if (value.startsWith("{") && value.endsWith("}")) { const object: ObjectValue = {}; const inside = value.slice(1, -1).trim(); for (const part of inside ? splitTop(inside, ",") : []) { const equals = part.indexOf("="); if (equals < 1) fail("invalid inline table", line); setPath(object, part.slice(0, equals).split(".").map(key => unquoteKey(key, line)), parseValue(part.slice(equals + 1), line), line); } return object; } if (/^[-+]?\d(?:[\d_]*\d)?(?:\.\d+)?(?:[eE][-+]?\d+)?$/.test(value)) { const number = Number(value.replaceAll("_", "")); if (!Number.isFinite(number)) fail("invalid number", line); return number; } if (/^\d{4}-\d\d-\d\d(?:[Tt ].*)?$/.test(value)) return value; fail(`unsupported value: ${value}`, line); }

export function tomlToJson(input: string): TomlValue {
  const root: ObjectValue = {};
  let table: string[] = [];
  let arrayTable: ObjectValue | null = null;
  for (const [index, raw] of input.split(/\r?\n/).entries()) {
    const line = index + 1;
    const clean = stripComment(raw).trim();
    if (!clean) continue;
    if (clean.startsWith("[[") && clean.endsWith("]]")) {
      const path = clean.slice(2, -2).trim().split(".").map(key => unquoteKey(key, line));
      const parent = objectAt(root, path.slice(0, -1), line);
      const name = path[path.length - 1];
      const current = parent[name];
      if (current !== undefined && !Array.isArray(current)) fail(`key is not an array table: ${name}`, line);
      const entries = (current as TomlValue[] | undefined) ?? [];
      const object: ObjectValue = {};
      entries.push(object);
      parent[name] = entries;
      arrayTable = object;
      table = [];
      continue;
    }
    if (clean.startsWith("[") && clean.endsWith("]")) { table = clean.slice(1, -1).trim().split(".").map(key => unquoteKey(key, line)); arrayTable = null; continue; }
    const equals = clean.indexOf("=");
    if (equals < 1) fail("expected key = value", line);
    const keys = clean.slice(0, equals).trim().split(".").map(key => unquoteKey(key, line));
    setPath(arrayTable ?? root, arrayTable ? keys : [...table, ...keys], parseValue(clean.slice(equals + 1), line), line);
  }
  return root;
}
export function formatJson(value: TomlValue): string { return JSON.stringify(value, null, 2); }
