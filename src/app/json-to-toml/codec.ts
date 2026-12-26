type JsonValue = null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue };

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
  let value: JsonValue;
  try { value = JSON.parse(input) as JsonValue; }
  catch (error) { throw new Error(`Invalid JSON: ${error instanceof Error ? error.message : "parse error"}`); }
  if (!value || Array.isArray(value) || typeof value !== "object") throw new Error("The JSON root must be an object.");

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
  return lines.join("\n").trim() + "\n";
}
