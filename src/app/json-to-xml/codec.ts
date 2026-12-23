type JsonValue = null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue };

function escapeXml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function xmlName(name: string): string {
  const cleaned = name.replace(/[^A-Za-z0-9_.-]/g, "_");
  return /^[A-Za-z_]/.test(cleaned) ? cleaned || "item" : `_${cleaned}`;
}
function render(value: JsonValue, name: string, level: number): string {
  const indent = "  ".repeat(level);
  const tag = xmlName(name);
  if (value === null) return `${indent}<${tag} />`;
  if (typeof value !== "object") return `${indent}<${tag}>${escapeXml(String(value))}</${tag}>`;
  if (Array.isArray(value)) return value.map(item => render(item, "item", level)).join("\n");
  const entries = Object.entries(value);
  if (!entries.length) return `${indent}<${tag} />`;
  return `${indent}<${tag}>\n${entries.map(([key, item]) => render(item, key, level + 1)).join("\n")}\n${indent}</${tag}>`;
}
export function jsonToXml(input: string, rootName: string): string {
  let value: JsonValue;
  try { value = JSON.parse(input) as JsonValue; } catch (error) { throw new Error(`Invalid JSON: ${error instanceof Error ? error.message : "parse error"}`); }
  if (!rootName.trim() || !/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(rootName)) throw new Error("Root element must be a valid XML name.");
  return `<?xml version="1.0" encoding="UTF-8"?>\n${render(value, rootName, 0)}\n`;
}
