export type TomlValue = string | number | boolean | TomlValue[] | { [key: string]: TomlValue };
type ObjectValue = { [key: string]: TomlValue };

function fail(message: string, line: number): never { throw new Error(`TOML line ${line}: ${message}`); }

function splitTop(text: string, separator: string, line: number): string[] {
  const result: string[] = [];
  let start = 0;
  let depth = 0;
  let quote = "";
  let triple = false;
  for (let index = 0; index < text.length; index++) {
    const char = text[index];
    if (quote) {
      if (triple && text.startsWith(quote.repeat(3), index)) { quote = ""; triple = false; index += 2; }
      else if (!triple && char === quote && (quote === "'" || text[index - 1] !== "\\")) quote = "";
      continue;
    }
    if ((char === '"' || char === "'") && text.startsWith(char.repeat(3), index)) { quote = char; triple = true; index += 2; continue; }
    if (char === '"' || char === "'") { quote = char; continue; }
    if (char === "[" || char === "{") depth++;
    else if (char === "]" || char === "}") { depth--; if (depth < 0) fail("unexpected closing bracket", line); }
    else if (char === separator && depth === 0) { result.push(text.slice(start, index)); start = index + 1; }
  }
  if (quote || depth !== 0) fail("unclosed string, array, or inline table", line);
  result.push(text.slice(start));
  return result;
}

function stripComment(text: string, line: number): string {
  let quote = "";
  let triple = false;
  for (let index = 0; index < text.length; index++) {
    const char = text[index];
    if (quote) {
      if (triple && text.startsWith(quote.repeat(3), index)) { quote = ""; triple = false; index += 2; }
      else if (!triple && char === quote && (quote === "'" || text[index - 1] !== "\\")) quote = "";
    } else if ((char === '"' || char === "'") && text.startsWith(char.repeat(3), index)) { quote = char; triple = true; index += 2; }
    else if (char === '"' || char === "'") quote = char;
    else if (char === "#") return text.slice(0, index);
  }
  if (quote) fail("unterminated string", line);
  return text;
}

function unquoteKey(key: string, line: number): string {
  const value = key.trim();
  if (!value) return fail("empty key", line);
  if (value.startsWith('"') && value.endsWith('"')) {
    try { return JSON.parse(value) as string; } catch { return fail("invalid quoted key", line); }
  }
  if (value.startsWith("'") && value.endsWith("'")) return value.slice(1, -1);
  if (!/^[A-Za-z0-9_-]+$/.test(value)) fail(`invalid key: ${value}`, line);
  return value;
}

function splitDotted(text: string, line: number): string[] {
  const parts = splitTop(text, ".", line).map(part => unquoteKey(part, line));
  if (parts.some(part => !part)) fail("invalid dotted key", line);
  return parts;
}

function setPath(root: ObjectValue, path: string[], value: TomlValue, line: number): void {
  let target = root;
  for (const key of path.slice(0, -1)) {
    const current = target[key];
    if (current === undefined) target[key] = Object.create(null) as ObjectValue;
    else if (typeof current !== "object" || Array.isArray(current)) fail(`key conflicts with table: ${key}`, line);
    target = target[key] as ObjectValue;
  }
  const last = path[path.length - 1];
  if (!last || Object.prototype.hasOwnProperty.call(target, last)) fail(`duplicate key: ${path.join(".")}`, line);
  target[last] = value;
}

function objectAt(root: ObjectValue, path: string[], line: number): ObjectValue {
  let target = root;
  for (const key of path) {
    const current = target[key];
    if (current === undefined) target[key] = Object.create(null) as ObjectValue;
    else if (typeof current !== "object" || Array.isArray(current)) fail(`key conflicts with table: ${key}`, line);
    target = target[key] as ObjectValue;
  }
  return target;
}

function parseValue(text: string, line: number): TomlValue {
  const value = text.trim();
  if (!value) return fail("missing value", line);
  if (value.startsWith('"""') || value.startsWith("'''")) {
    const quote = value.slice(0, 3);
    if (!value.endsWith(quote) || value.length < 6) return fail("unterminated multiline string", line);
    const body = value.slice(3, -3).replace(/^\r?\n/, "");
    if (quote === "'''") return body;
    try { return JSON.parse(`"${body.replace(/\\\r?\n\s*/g, "")}"`) as string; }
    catch { return fail("invalid multiline basic string", line); }
  }
  if (value.startsWith('"')) {
    if (!value.endsWith('"')) return fail("unterminated string", line);
    try { return JSON.parse(value) as string; } catch { return fail("invalid string", line); }
  }
  if (value.startsWith("'") && value.endsWith("'") && value.length >= 2) {
    if (value.slice(1, -1).includes("'")) return fail("invalid literal string", line);
    return value.slice(1, -1);
  }
  if (value === "true" || value === "false") return value === "true";
  if (value.startsWith("[") && value.endsWith("]")) {
    const inside = value.slice(1, -1).trim();
    return inside ? splitTop(inside, ",", line).filter(part => part.trim()).map(part => parseValue(part, line)) : [];
  }
  if (value.startsWith("{") && value.endsWith("}")) {
    const object: ObjectValue = Object.create(null) as ObjectValue;
    const inside = value.slice(1, -1).trim();
    for (const part of inside ? splitTop(inside, ",", line).filter(item => item.trim()) : []) {
      const assignment = splitTop(part, "=", line);
      if (assignment.length !== 2) fail("invalid inline table", line);
      setPath(object, splitDotted(assignment[0], line), parseValue(assignment[1], line), line);
    }
    return object;
  }
  if (/^[+-]?(?:0|[1-9](?:_?\d)*)(?:\.\d(?:_?\d)*)?(?:[eE][+-]?\d(?:_?\d)*)?$/.test(value)) {
    const number = Number(value.replaceAll("_", ""));
    if (!Number.isFinite(number)) fail("number is outside the supported finite range", line);
    return number;
  }
  if (/^[+-]?(?:inf|nan)$/i.test(value)) return fail("non-finite numbers cannot be represented in JSON", line);
  if (/^\d{4}-\d\d-\d\d(?:[Tt ].*)?$/.test(value)) return value;
  return fail(`unsupported or invalid value: ${value}`, line);
}

export function tomlToJson(input: string): TomlValue {
  if (!input.trim()) throw new Error("Enter TOML to convert.");
  const root: ObjectValue = Object.create(null) as ObjectValue;
  let current: ObjectValue = root;
  const seenTables = new Set<string>();
  for (const [index, raw] of input.split(/\r?\n/).entries()) {
    const line = index + 1;
    const clean = stripComment(raw, line).trim();
    if (!clean) continue;
    if (clean.startsWith("[[") && clean.endsWith("]]")) {
      const path = splitDotted(clean.slice(2, -2), line);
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
