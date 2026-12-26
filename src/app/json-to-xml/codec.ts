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
    const canonical = (text: string) => {
      const match = /^(-?)(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(text);
      if (!match) return null;
      const fraction = match[3] || "";
      let digits = `${match[2]}${fraction}`.replace(/^0+/, "");
      if (!digits) return "0";
      let exponent = Number(match[4] || 0) - fraction.length;
      while (digits.endsWith("0")) { digits = digits.slice(0, -1); exponent += 1; }
      return `${match[1]}${digits}e${exponent}`;
    };
    if (Object.is(parsed, -0) || canonical(token) !== canonical(String(parsed))) {
      throw new Error("JSON number cannot be represented precisely by JavaScript.");
    }
    index += token.length - 1;
  }
}
const validXmlName = /^[\p{L}_][\p{L}\p{N}\p{M}._-]*$/u;

function escapeXml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;").replace(/'/g, "&apos;");
}

function validateXmlText(value: string): void {
  for (let index = 0; index < value.length; index++) {
    const code = value.codePointAt(index)!;
    if (!(code === 0x9 || code === 0xa || code === 0xd || (code >= 0x20 && code <= 0xd7ff) || (code >= 0xe000 && code <= 0xfffd) || (code >= 0x10000 && code <= 0x10ffff && (code & 0xffff) < 0xfffe))) {
      throw new Error("Input contains a character that XML 1.0 cannot represent.");
    }
    if (code > 0xffff) index++;
  }
}

function xmlName(name: string): string {
  if (validXmlName.test(name) && !/^xml/i.test(name)) return name;
  const mapped = name.replace(/[^\p{L}\p{N}\p{M}._-]/gu, "_");
  const valid = /^[\p{L}_]/u.test(mapped) ? mapped : `_${mapped}`;
  return /^xml/i.test(valid) ? `_${valid}` : valid;
}

function render(value: JsonValue, name: string, level: number, state: { nodes: number }): string {
  state.nodes += 1;
  if (level > 100 || state.nodes > 10_000) throw new Error("JSON is too deeply nested or contains too many values.");
  const indent = "  ".repeat(level);
  const tag = xmlName(name);
  if (value === null) return `${indent}<${tag} />`;
  if (typeof value !== "object") {
    const text = String(value);
    validateXmlText(text);
    return `${indent}<${tag}>${escapeXml(text)}</${tag}>`;
  }
  if (Array.isArray(value)) {
    if (!value.length) return `${indent}<${tag} />`;
    return `${indent}<${tag}>\n${value.map(item => render(item, "item", level + 1, state)).join("\n")}\n${indent}</${tag}>`;
  }
  const entries = Object.entries(value);
  const mappedNames = new Set<string>();
  for (const [key] of entries) {
    const mapped = xmlName(key);
    if (mappedNames.has(mapped)) throw new Error(`Object keys map to the same XML element name: ${key}`);
    mappedNames.add(mapped);
  }
  if (!entries.length) return `${indent}<${tag} />`;
  return `${indent}<${tag}>\n${entries.map(([key, item]) => render(item, key, level + 1, state)).join("\n")}\n${indent}</${tag}>`;
}

export function jsonToXml(input: string, rootName: string): string {
  if (input.length > 500_000) throw new Error("Input exceeds the 500,000-character limit.");
  let value: JsonValue;
  try { rejectRoundedNumbers(input); value = JSON.parse(input) as JsonValue; } catch (error) { throw new Error(`Invalid JSON: ${error instanceof Error ? error.message : "parse error"}`); }
<<<<<<< HEAD
  const pending: { value: JsonValue; depth: number }[] = [{ value, depth: 0 }];
  let nodes = 0;
  while (pending.length) {
    const current = pending.pop()!;
    if (++nodes > 100_000) throw new Error("Input exceeds the 100,000-value limit.");
    if (current.depth > 100) throw new Error("Input nesting exceeds the 100-level limit.");
    if (current.value !== null && typeof current.value === "object") {
      for (const child of Array.isArray(current.value) ? current.value : Object.values(current.value)) {
        pending.push({ value: child, depth: current.depth + 1 });
      }
    }
  }
  if (!rootName.trim() || !/^[\p{L}_][\p{L}\p{N}\p{M}._-]*$/u.test(rootName) || /^xml/i.test(rootName)) throw new Error("Root element must be a valid XML name and must not start with 'xml'.");
  return `<?xml version="1.0" encoding="UTF-8"?>\n${render(value, rootName, 0)}\n`;
=======
  if (!rootName.trim() || !/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(rootName) || /^xml/i.test(rootName)) throw new Error("Root element must be a valid XML name and must not start with 'xml'.");
  return `<?xml version="1.0" encoding="UTF-8"?>\n${render(value, rootName, 0, { nodes: 0 })}\n`;
>>>>>>> lane/fm-opt-a
}
