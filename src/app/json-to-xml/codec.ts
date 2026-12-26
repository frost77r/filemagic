type JsonValue = null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue };

const validXmlName = /^[\p{L}_][\p{L}\p{N}\p{M}._-]*$/u;

function escapeXml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;").replace(/'/g, "&apos;");
}

function validateXmlText(value: string): void {
  for (let index = 0; index < value.length; index++) {
    const code = value.codePointAt(index)!;
    if (!(code === 0x9 || code === 0xa || code === 0xd || (code >= 0x20 && code <= 0xd7ff) || (code >= 0xe000 && code <= 0xfffd) || (code >= 0x10000 && code <= 0x10ffff))) {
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

function render(value: JsonValue, name: string, level: number): string {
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
    return `${indent}<${tag}>\n${value.map(item => render(item, "item", level + 1)).join("\n")}\n${indent}</${tag}>`;
  }
  const entries = Object.entries(value);
  const mappedNames = new Set<string>();
  for (const [key] of entries) {
    const mapped = xmlName(key);
    if (mappedNames.has(mapped)) throw new Error(`Object keys map to the same XML element name: ${key}`);
    mappedNames.add(mapped);
  }
  if (!entries.length) return `${indent}<${tag} />`;
  return `${indent}<${tag}>\n${entries.map(([key, item]) => render(item, key, level + 1)).join("\n")}\n${indent}</${tag}>`;
}

export function jsonToXml(input: string, rootName: string): string {
  let value: JsonValue;
  try { value = JSON.parse(input) as JsonValue; } catch (error) { throw new Error(`Invalid JSON: ${error instanceof Error ? error.message : "parse error"}`); }
  if (!rootName.trim() || !/^[\p{L}_][\p{L}\p{N}\p{M}._-]*$/u.test(rootName) || /^xml/i.test(rootName)) throw new Error("Root element must be a valid XML name and must not start with 'xml'.");
  return `<?xml version="1.0" encoding="UTF-8"?>\n${render(value, rootName, 0)}\n`;
}
