const MAX_INPUT_LENGTH = 500_000;
const MAX_NESTING_DEPTH = 100;

export type TomlValue = string | number | boolean | TomlValue[] | { [key: string]: TomlValue };
type ObjectValue = { [key: string]: TomlValue };

function fail(message: string, line: number): never { throw new Error(`TOML line ${line}: ${message}`); }

function isEscaped(text: string, index: number): boolean {
  let slashes = 0;
  for (let cursor = index - 1; cursor >= 0 && text[cursor] === "\\"; cursor--) slashes++;
  return slashes % 2 === 1;
}

function splitTop(text: string, separator: string, line: number): string[] {
  const result: string[] = [];
  let start = 0;
  const brackets: string[] = [];
  let quote = "";
  let triple = false;
  for (let index = 0; index < text.length; index++) {
    const char = text[index];
    if (quote) {
      if (triple && text.startsWith(quote.repeat(3), index) && !isEscaped(text, index)) { quote = ""; triple = false; index += 2; }
      else if (!triple && char === quote && (quote === "'" || !isEscaped(text, index))) quote = "";
      continue;
    }
    if ((char === '"' || char === "'") && text.startsWith(char.repeat(3), index)) { quote = char; triple = true; index += 2; continue; }
    if (char === '"' || char === "'") { quote = char; continue; }
    if (char === "[" || char === "{") brackets.push(char);
    else if (char === "]" || char === "}") {
      const expected = char === "]" ? "[" : "{";
      if (brackets.pop() !== expected) fail("mismatched closing bracket", line);
    }
    else if (char === separator && brackets.length === 0) { result.push(text.slice(start, index)); start = index + 1; }
  }
  if (quote || brackets.length !== 0) fail("unclosed string, array, or inline table", line);
  result.push(text.slice(start));
  return result;
}

function logicalLines(input: string): string[] {
  const lines: string[] = [];
  let current = "";
  let quote = "";
  let triple = false;
  const brackets: string[] = [];
  let line = 1;
  let index = 0;
  while (index < input.length) {
    const char = input[index];
    if (quote) {
      current += char;
      if (triple && input.startsWith(quote.repeat(3), index) && !isEscaped(input, index)) {
        current += input.slice(index + 1, index + 3);
        index += 3;
        quote = "";
        triple = false;
        continue;
      }
      if (!triple && char === quote && (quote === "'" || !isEscaped(input, index))) quote = "";
      if (char === "\n") line++;
      index++;
      continue;
    }
    if (char === "#") {
      while (index < input.length && input[index] !== "\n") index++;
      continue;
    }
    if ((char === '"' || char === "'") && input.startsWith(char.repeat(3), index)) {
      current += input.slice(index, index + 3);
      quote = char;
      triple = true;
      index += 3;
      continue;
    }
    if (char === '"' || char === "'") { current += char; quote = char; index++; continue; }
    if (char === "[" || char === "{") {
      brackets.push(char);
      if (brackets.length > MAX_NESTING_DEPTH) fail(`maximum nesting depth (${MAX_NESTING_DEPTH}) exceeded`, line);
      current += char;
      index++;
      continue;
    }
    if (char === "]" || char === "}") {
      const expected = char === "]" ? "[" : "{";
      if (brackets.pop() !== expected) fail("mismatched closing bracket", line);
      current += char;
      index++;
      continue;
    }
    if (char === "\n") {
      if (quote || brackets.length > 0) current += char;
      else { lines.push(current); current = ""; }
      line++;
      index++;
      continue;
    }
    current += char;
    index++;
  }
  if (quote || brackets.length !== 0) fail("unclosed string, array, or inline table", line);
  lines.push(current);
  return lines;
}

function unquoteKey(key: string, line: number): string {
  const value = key.trim();
  if (!value) return fail("empty key", line);
  if (value.startsWith('"') && value.endsWith('"')) {
    try { return JSON.parse(value) as string; } catch { return fail("invalid quoted key", line); }
  }
  if (value.startsWith("'") && value.endsWith("'")) {
    const body = value.slice(1, -1);
    if (body.includes("'")) return fail("invalid quoted key", line);
    return body;
  }
  if (!/^[A-Za-z0-9_-]+$/.test(value)) fail(`invalid key: ${value}`, line);
  return value;
}

function splitDotted(text: string, line: number): string[] {
  const parts = splitTop(text, ".", line).map(part => unquoteKey(part, line));
  if (parts.some(part => !part)) fail("invalid dotted key", line);
  if (parts.length > MAX_NESTING_DEPTH) fail(`maximum nesting depth (${MAX_NESTING_DEPTH}) exceeded`, line);
  return parts;
}

function objectChild(target: ObjectValue, key: string, line: number): ObjectValue {
  const current = target[key];
  if (current === undefined) {
    target[key] = Object.create(null) as ObjectValue;
    return target[key] as ObjectValue;
  }
  if (Array.isArray(current)) {
    const last = current[current.length - 1];
    if (!last || typeof last !== "object" || Array.isArray(last)) fail(`key conflicts with array table: ${key}`, line);
    return last as ObjectValue;
  }
  if (typeof current !== "object") fail(`key conflicts with table: ${key}`, line);
  return current as ObjectValue;
}

function setPath(root: ObjectValue, path: string[], value: TomlValue, line: number): void {
  if (!path.length) fail("empty key", line);
  let target = root;
  for (const key of path.slice(0, -1)) target = objectChild(target, key, line);
  const last = path[path.length - 1];
  if (!last || Object.prototype.hasOwnProperty.call(target, last)) fail(`duplicate key: ${path.join(".")}`, line);
  target[last] = value;
}

function objectAt(root: ObjectValue, path: string[], line: number): ObjectValue {
  let target = root;
  for (const key of path) target = objectChild(target, key, line);
  return target;
}

function canonicalDecimal(value: string): string | null {
  const match = /^([+-]?)(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(value);
  if (!match) return null;
  const fraction = match[3] || "";
  let digits = `${match[2]}${fraction}`.replace(/^0+/, "");
  if (!digits) return "0";
  let exponent = Number(match[4] || 0) - fraction.length;
  while (digits.endsWith("0")) { digits = digits.slice(0, -1); exponent += 1; }
  return `${match[1] === "-" ? "-" : ""}${digits}e${exponent}`;
}

function parseDateTime(value: string, line: number): string | undefined {
  const date = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  const dateTime = /^(\d{4})-(\d{2})-(\d{2})[Tt ](\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(?:[Zz]|[+-]\d{2}:\d{2})?$/.exec(value);
  const time = /^(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?$/.exec(value);
  if (!date && !dateTime && !time) return undefined;
  const year = Number(date?.[1] ?? dateTime?.[1]);
  const month = Number(date?.[2] ?? dateTime?.[2]);
  const day = Number(date?.[3] ?? dateTime?.[3]);
  if (date || dateTime) {
    const monthLengths = [31, (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (month < 1 || month > 12 || day < 1 || day > (monthLengths[month - 1] ?? 0)) fail("invalid date", line);
  }
  const hour = Number(dateTime?.[4] ?? time?.[1] ?? 0);
  const minute = Number(dateTime?.[5] ?? time?.[2] ?? 0);
  const second = Number(dateTime?.[6] ?? time?.[3] ?? 0);
  if (hour > 23 || minute > 59 || second > 59) fail("invalid time", line);
  const offset = dateTime?.[0].match(/[+-](\d{2}):(\d{2})$/);
  if (offset && (Number(offset[1]) > 23 || Number(offset[2]) > 59)) fail("invalid time offset", line);
  return value;
}

function splitList(inside: string, line: number): string[] {
  if (!inside.trim()) return [];
  const parts = splitTop(inside, ",", line);
  if (parts[parts.length - 1].trim() === "") parts.pop();
  if (parts.some(part => !part.trim())) fail("empty array element", line);
  return parts;
}

function parseValue(text: string, line: number): TomlValue {
  const value = text.trim();
  if (!value) return fail("missing value", line);
  if (value.startsWith('"""') || value.startsWith("'''")) {
    const quote = value.slice(0, 3);
    if (!value.endsWith(quote) || value.length < 6) return fail("unterminated multiline string", line);
    const body = value.slice(3, -3).replace(/^\r?\n/, "");
    if (quote === "'''") {
      if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(body)) return fail("invalid multiline literal string", line);
      return body;
    }
    const normalized = body.replace(/\\\r?\n[ \t]*/g, "").replace(/\r?\n/g, "\\n").replace(/\t/g, "\\t");
    try { return JSON.parse(`"${normalized}"`) as string; }
    catch { return fail("invalid multiline basic string", line); }
  }
  if (value.startsWith('"')) {
    if (!value.endsWith('"')) return fail("unterminated string", line);
    try { return JSON.parse(value) as string; } catch { return fail("invalid string", line); }
  }
  if (value.startsWith("'") && value.endsWith("'") && value.length >= 2) {
    const body = value.slice(1, -1);
    if (body.includes("'") || /[\u0000-\u0008\u000a-\u001f\u007f]/.test(body)) return fail("invalid literal string", line);
    return body;
  }
  if (value === "true" || value === "false") return value === "true";
  if (value.startsWith("[") && value.endsWith("]")) {
    const values = splitList(value.slice(1, -1), line).map(part => parseValue(part, line));
    return values;
  }
  if (value.startsWith("{") && value.endsWith("}")) {
    const inside = value.slice(1, -1);
    if (inside.trimEnd().endsWith(",")) fail("trailing comma is not allowed in an inline table", line);
    const object: ObjectValue = Object.create(null) as ObjectValue;
    const parts = splitList(inside, line);
    for (const part of parts) {
      const assignment = splitTop(part, "=", line);
      if (assignment.length !== 2) fail("invalid inline table", line);
      setPath(object, splitDotted(assignment[0], line), parseValue(assignment[1], line), line);
    }
    return object;
  }
  const dateTime = parseDateTime(value, line);
  if (dateTime) return dateTime;
  if (/^\d{4}-\d\d-\d\d|^\d\d:\d\d:\d\d/.test(value)) return fail(`unsupported or invalid value: ${value}`, line);
  if (/^[+-]?(?:0|[1-9](?:_?\d)*)(?:\.\d(?:_?\d)*)?(?:[eE][+-]?\d(?:_?\d)*)?$/.test(value)) {
    const normalized = value.replaceAll("_", "");
    const number = Number(normalized);
    if (!Number.isFinite(number)) fail("number is outside the supported finite range", line);
    if (Object.is(number, -0)) fail("negative zero cannot be represented faithfully in JSON", line);
    if (canonicalDecimal(normalized) !== canonicalDecimal(String(number))) fail("number cannot be represented precisely", line);
    return number;
  }
  if (/^[+-]?(?:inf|nan)$/i.test(value)) return fail("non-finite numbers cannot be represented in JSON", line);
  return fail(`unsupported or invalid value: ${value}`, line);
}

export function tomlToJson(input: string): TomlValue {
  if (input.length > MAX_INPUT_LENGTH) throw new Error(`Input is too large; limit TOML to ${MAX_INPUT_LENGTH.toLocaleString()} characters.`);
  if (!input.trim()) throw new Error("Enter TOML to convert.");
  const root: ObjectValue = Object.create(null) as ObjectValue;
  let current: ObjectValue = root;
  const seenTables = new Set<string>();
  for (const [index, raw] of logicalLines(input).entries()) {
    const line = index + 1;
    const clean = raw.trim();
    if (!clean) continue;
    if (clean.startsWith("[[") && clean.endsWith("]]")) {
      const path = splitDotted(clean.slice(2, -2), line);
      if (!path.length) fail("empty array table", line);
      const parent = objectAt(root, path.slice(0, -1), line);
      const name = path[path.length - 1];
      const existing = parent[name];
      if (existing !== undefined && !Array.isArray(existing)) fail(`key is not an array table: ${name}`, line);
      const entries = (existing as TomlValue[] | undefined) ?? [];
      const entry: ObjectValue = Object.create(null) as ObjectValue;
      entries.push(entry);
      parent[name] = entries;
      current = entry;
      continue;
    }
    if (clean.startsWith("[") && clean.endsWith("]")) {
      const path = splitDotted(clean.slice(1, -1), line);
      const pathKey = path.join(".");
      if (seenTables.has(pathKey)) fail(`duplicate table: ${pathKey}`, line);
      const parent = objectAt(root, path.slice(0, -1), line);
      if (Array.isArray(parent[path[path.length - 1]])) fail(`table conflicts with array table: ${pathKey}`, line);
      seenTables.add(pathKey);
      current = objectAt(root, path, line);
      continue;
    }
    const assignment = splitTop(clean, "=", line);
    if (assignment.length !== 2) fail("expected key = value", line);
    setPath(current, splitDotted(assignment[0], line), parseValue(assignment[1], line), line);
  }
  return root;
}

export function formatJson(value: TomlValue): string { return JSON.stringify(value, null, 2); }
