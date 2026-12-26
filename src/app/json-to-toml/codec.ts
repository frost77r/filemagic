type JsonValue = null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue };

function rejectRoundedNumbers(source: string): void {
  let inString = false;
  let escaped = false;
  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') inString = false;
      continue;
    }
    if (char === '"') { inString = true; continue; }
    if (char !== "-" && (char < "0" || char > "9")) continue;
    const token = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/.exec(source.slice(index))?.[0];
    if (!token) continue;
    const parsed = Number(token);
    if (!Number.isFinite(parsed)) throw new Error("JSON number is outside JavaScript's finite range.");
    const match = /^(-?)(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(token);
    if (!match) continue;
    const fraction = match[3] || "";
    let digits = `${match[2]}${fraction}`.replace(/^0+/, "");
    if (!digits) digits = "0";
    let exponent = Number(match[4] || 0) - fraction.length;
    while (digits.length > 1 && digits.endsWith("0")) { digits = digits.slice(0, -1); exponent += 1; }
    const canonical = `${match[1]}${digits}e${exponent}`;
    const parsedText = String(parsed);
    const parsedMatch = /^(-?)(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(parsedText);
    if (!parsedMatch) throw new Error("JSON number cannot be represented precisely by JavaScript.");
    const parsedFraction = parsedMatch[3] || "";
    let parsedDigits = `${parsedMatch[2]}${parsedFraction}`.replace(/^0+/, "");
    if (!parsedDigits) parsedDigits = "0";
    let parsedExponent = Number(parsedMatch[4] || 0) - parsedFraction.length;
    while (parsedDigits.length > 1 && parsedDigits.endsWith("0")) { parsedDigits = parsedDigits.slice(0, -1); parsedExponent += 1; }
    if (Object.is(parsed, -0) || canonical !== `${parsedMatch[1]}${parsedDigits}e${parsedExponent}`) {
      throw new Error("JSON number cannot be represented precisely by JavaScript.");
    }
    index += token.length - 1;
  }
}
const MAX_INPUT_LENGTH = 500_000;
const MAX_OUTPUT_LENGTH = 1_000_000;
const MAX_DEPTH = 100;
const MAX_NODES = 100_000;

function validateTomlString(value: string): void {
  for (let index = 0; index < value.length; index++) {
    const code = value.charCodeAt(index);
    if (code >= 0xd800 && code <= 0xdbff) {
      const next = value.charCodeAt(index + 1);
      if (next < 0xdc00 || next > 0xdfff) throw new Error("TOML strings cannot represent unpaired Unicode surrogates.");
      index++;
    } else if (code >= 0xdc00 && code <= 0xdfff) {
      throw new Error("TOML strings cannot represent unpaired Unicode surrogates.");
    }
  }
}

function keyPart(key: string): string {
  validateTomlString(key);
  return /^[A-Za-z0-9_-]+$/.test(key) ? key : JSON.stringify(key);
}

function validateValue(value: JsonValue, depth: number, state: { nodes: number }): void {
  state.nodes += 1;
  if (state.nodes > MAX_NODES) throw new Error("Input contains too many values (maximum 100,000). ");
  if (depth > MAX_DEPTH) throw new Error("Input nesting is too deep (maximum 100 levels). ");
  if (typeof value === "number" && !Number.isFinite(value)) throw new Error("TOML cannot represent non-finite numbers.");
  if (value === null || typeof value !== "object") return;
  if (Array.isArray(value)) {
    for (const item of value) validateValue(item, depth + 1, state);
    return;
  }
  for (const [key, item] of Object.entries(value)) {
    // Key serialization is deliberately checked here too, before rendering a large tree.
    keyPart(key);
    validateValue(item, depth + 1, state);
  }
}

function scalar(value: JsonValue): string {
  if (value === null) throw new Error("TOML has no null value; replace null before converting.");
  if (typeof value === "string") {
    validateTomlString(value);
    return JSON.stringify(value);
  }
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "number") {
    if (!Number.isFinite(value)) throw new Error("TOML cannot represent non-finite numbers.");
    return Object.is(value, -0) ? "-0.0" : String(value);
  }
  if (Array.isArray(value)) return `[${value.map(item => item !== null && typeof item === "object" && !Array.isArray(item) ? inlineTable(item as Record<string, JsonValue>) : scalar(item)).join(", ")}]`;
  return inlineTable(value as Record<string, JsonValue>);
}

function inlineTable(value: Record<string, JsonValue>): string {
  return `{ ${Object.entries(value).map(([key, item]) => `${keyPart(key)} = ${scalar(item)}`).join(", ")} }`;
}

export function jsonToToml(input: string): string {
  if (input.length > MAX_INPUT_LENGTH) throw new Error("Input is limited to 500,000 characters.");
  let value: JsonValue;
  try { rejectRoundedNumbers(input); value = JSON.parse(input) as JsonValue; }
  catch (error) { throw new Error(`Invalid JSON: ${error instanceof Error ? error.message : "parse error"}`); }
  if (!value || Array.isArray(value) || typeof value !== "object") throw new Error("The JSON root must be an object.");
  validateValue(value, 0, { nodes: 0 });

  const lines: string[] = [];
  function emitObject(object: Record<string, JsonValue>, path: string[]) {
    const scalarEntries: [string, JsonValue][] = [];
    const objectEntries: [string, Record<string, JsonValue>][] = [];
    for (const [key, item] of Object.entries(object)) {
      if (item !== null && typeof item === "object" && !Array.isArray(item)) objectEntries.push([key, item as Record<string, JsonValue>]);
      else scalarEntries.push([key, item]);
    }
    if (path.length) lines.push(`[${path.map(keyPart).join(".")}]`);
    for (const [key, item] of scalarEntries) lines.push(`${keyPart(key)} = ${scalar(item)}`);
    if (path.length && (scalarEntries.length || objectEntries.length)) lines.push("");
    objectEntries.forEach(([key, item], index) => {
      emitObject(item, [...path, key]);
      if (index !== objectEntries.length - 1) lines.push("");
    });
  }
  emitObject(value as Record<string, JsonValue>, []);
  const output = lines.join("\n").trim() + "\n";
  if (output.length > MAX_OUTPUT_LENGTH) throw new Error("Output is limited to 1,000,000 characters.");
  return output;
}
