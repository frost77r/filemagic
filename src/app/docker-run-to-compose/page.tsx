"use client";
import { useState } from "react";

const T = {
  en: { title: "Docker run to Compose", desc: "Convert a supported docker run command locally. Commands are parsed, never executed.", input: "docker run command", convert: "Convert", clear: "Clear", example: "Example", copy: "Copy YAML", compose: "Compose YAML", error: "Could not convert this command.", copyOk: "Copied.", copyFail: "Clipboard unavailable; select the YAML manually.", sensitive: "This command contains environment variable names that may be sensitive; review the output before sharing.", hint: "Unsupported or ambiguous flags are rejected. Review Compose compatibility and secrets before use.", language: "Language" },
  "zh-CN": { title: "Docker run 转 Compose", desc: "在本地转换支持的 docker run 命令；不会执行命令。", input: "docker run 命令", convert: "转换", clear: "清空", example: "示例", copy: "复制 YAML", compose: "Compose YAML", error: "无法转换此命令。", copyOk: "已复制。", copyFail: "剪贴板不可用，请手动选择 YAML。", sensitive: "此命令包含可能敏感的环境变量名；分享前请检查输出。", hint: "不支持或有歧义的选项会被拒绝。使用前请检查 Compose 兼容性与机密信息。", language: "语言" },
  "zh-TW": { title: "Docker run 轉 Compose", desc: "在本機轉換支援的 docker run 命令；不會執行命令。", input: "docker run 命令", convert: "轉換", clear: "清除", example: "範例", copy: "複製 YAML", compose: "Compose YAML", error: "無法轉換此命令。", copyOk: "已複製。", copyFail: "剪貼簿不可用，請手動選取 YAML。", sensitive: "此命令包含可能敏感的環境變數名稱；分享前請檢查輸出。", hint: "不支援或有歧義的選項會遭拒。使用前請檢查 Compose 相容性與機密資訊。", language: "語言" },
  ja: { title: "Docker run から Compose", desc: "対応する docker run コマンドをローカルで変換します。実行はしません。", input: "docker run コマンド", convert: "変換", clear: "クリア", example: "例", copy: "YAML をコピー", compose: "Compose YAML", error: "コマンドを変換できません。", copyOk: "コピーしました。", copyFail: "クリップボードを利用できません。YAML を手動で選択してください。", sensitive: "機密の可能性がある環境変数名が含まれます。共有前に出力を確認してください。", hint: "未対応または曖昧なオプションは拒否されます。互換性と秘密情報を確認してください。", language: "言語" },
  es: { title: "Docker run a Compose", desc: "Convierte localmente comandos docker run compatibles. No se ejecutan.", input: "Comando docker run", convert: "Convertir", clear: "Borrar", example: "Ejemplo", copy: "Copiar YAML", compose: "YAML de Compose", error: "No se pudo convertir el comando.", copyOk: "Copiado.", copyFail: "El portapapeles no está disponible; selecciona el YAML manualmente.", sensitive: "El comando contiene nombres de variables de entorno potencialmente sensibles; revisa la salida antes de compartirla.", hint: "Se rechazan opciones no compatibles o ambiguas. Revisa compatibilidad y secretos.", language: "Idioma" },
} as const;

type Parsed = { value: string; quoted: boolean };
function tokens(input: string): string[] {
  const out: string[] = [];
  let value = "";
  let quote = "";
  let escaped = false;
  let started = false;
  for (const char of input) {
    // Backslashes are literal inside single quotes, as in a POSIX shell.
    if (quote === "'") {
      if (char === "'") quote = "";
      else value += char;
      started = true;
      continue;
    }
    if (escaped) {
      if (quote === '"' && !/[\\$`"\n]/.test(char)) value += "\\";
      if (char !== "\n") value += char;
      escaped = false;
      started = true;
      continue;
    }
    if (quote === '"') {
      if (char === '"') { quote = ""; started = true; continue; }
      // POSIX double quotes only treat these characters as escapable.
      if (char === "\\") { escaped = true; started = true; continue; }
      value += char;
      started = true;
      continue;
    }
    if (char === "\\") { escaped = true; started = true; continue; }
    if (char === "'") { quote = char; started = true; continue; }
    if (char === '"') { quote = char; started = true; continue; }
    if (/\s/.test(char)) { if (started) { out.push(value); value = ""; started = false; } continue; }
    value += char;
    started = true;
  }
  if (escaped || quote) throw Error("quote");
  if (started) out.push(value);
  return out;
}

function yaml(value: string): string { return JSON.stringify(value); }
function entrypointYaml(value: string): string {
  if (!value.trim().startsWith("[")) return yaml(value);
  try {
    const parsed: unknown = JSON.parse(value);
    if (Array.isArray(parsed) && parsed.every(item => typeof item === "string")) return `[${parsed.map(item => yaml(item)).join(", ")}]`;
  } catch { /* Keep malformed JSON as a scalar so the user can review it. */ }
  return yaml(value);
}
function optionValue(token: string, long: string, short?: string): { key: string; value?: string } | null {
  if (token === long || (short && token === short)) return { key: long };
  if (token.startsWith(`${long}=`)) return { key: long, value: token.slice(long.length + 1) };
  return null;
}

function convertDockerRun(input: string): string {
  const args = tokens(input);
  if (args[0] !== "docker" || args[1] !== "run") throw Error("command");
  let index = 2;
  let name = "", restart = "", workdir = "", user = "", image = "", entrypoint = "", network = "";
  let command: string[] = [];
  const ports: string[] = [], volumes: string[] = [], env: string[] = [], capAdd: string[] = [], capDrop: string[] = [];
  let readOnly = false, privileged = false, stdinOpen = false, tty = false, init = false;
  const take = (inline: string | undefined): string => {
    const value = inline !== undefined ? inline : (() => {
      if (index >= args.length || args[index] === "--") throw Error("missing");
      return args[index++];
    })();
    if (!value) throw Error("missing");
    return value;
  };
  while (index < args.length) {
    const token = args[index++];
    if (!token.startsWith("-")) { image = token; command = args.slice(index); break; }
    if (token === "--") {
      if (index >= args.length || args[index].startsWith("-")) throw Error("image");
      image = args[index++];
      command = args.slice(index);
      break;
    }
    const eq = token.indexOf("=");
    let key = eq >= 0 ? token.slice(0, eq) : token;
    let inline = eq >= 0 ? token.slice(eq + 1) : undefined;
    const shortAttached = (prefix: string): string | undefined => token.startsWith(prefix) && token.length > prefix.length ? token.slice(prefix.length) : undefined;
    if (inline === undefined) {
      for (const short of ["-p", "-v", "-e", "-w", "-u"]) {
        const attached = shortAttached(short);
        if (attached !== undefined) { key = short; inline = attached; break; }
      }
    }
    const valueOption = (long: string, short?: string): string | null => {
      const match = optionValue(token, long, short);
      if (!match) return null;
      return take(match.value);
    };
    const value = valueOption("--name", "-name");
    if (value !== null) name = value;
    else if (key === "--restart") restart = take(inline);
    else if (key === "-p" || key === "--publish") ports.push(key === "-p" && inline === undefined ? take(shortAttached("-p")) : take(inline));
    else if (key === "-v" || key === "--volume") volumes.push(key === "-v" && inline === undefined ? take(shortAttached("-v")) : take(inline));
    else if (key === "-e" || key === "--env") env.push(key === "-e" && inline === undefined ? take(shortAttached("-e")) : take(inline));
    else if (key === "--network") network = take(inline);
    else if (key === "-w" || key === "--workdir") workdir = key === "-w" && inline === undefined ? take(shortAttached("-w")) : take(inline);
    else if (key === "-u" || key === "--user") user = key === "-u" && inline === undefined ? take(shortAttached("-u")) : take(inline);
    else if (key === "--entrypoint") entrypoint = take(inline);
    else if (key === "--cap-add") capAdd.push(take(inline));
    else if (key === "--cap-drop") capDrop.push(take(inline));
    else if (key === "--read-only" && inline === undefined) readOnly = true;
    else if (key === "--privileged" && inline === undefined) privileged = true;
    else if (key === "-i" || key === "--interactive") { if (inline !== undefined) throw Error("unsupported"); stdinOpen = true; }
    else if (key === "-t" || key === "--tty") { if (inline !== undefined) throw Error("unsupported"); tty = true; }
    else if (key === "--init") { if (inline !== undefined) throw Error("unsupported"); init = true; }
    else if (key === "-d" || key === "--detach") { if (inline !== undefined) throw Error("unsupported"); }
    else if (key === "-it" || key === "-ti") { if (inline !== undefined) throw Error("unsupported"); stdinOpen = true; tty = true; }
    else throw Error("unsupported");
  }
  if (!image) throw Error("image");
  if (restart && !/^(?:no|always|unless-stopped|on-failure(?::\d+)?)$/.test(restart)) throw Error("unsupported");
  if (network.startsWith("container:") && !network.slice("container:".length)) throw Error("unsupported");
  const lines = ["services:", `  ${yaml("app")}:`, `    image: ${yaml(image)}`];
  if (name) lines.push(`    container_name: ${yaml(name)}`);
  if (entrypoint) lines.push(`    entrypoint: ${entrypointYaml(entrypoint)}`);
  if (ports.length) lines.push("    ports:", ...ports.map(item => `      - ${yaml(item)}`));
  if (volumes.length) lines.push("    volumes:", ...volumes.map(item => `      - ${yaml(item)}`));
  if (env.length) lines.push("    environment:", ...env.map(item => `      - ${yaml(item)}`));
  if (restart) lines.push(`    restart: ${yaml(restart)}`);
  if (network && (network === "host" || network === "none" || network.startsWith("container:")) && ports.length) throw Error("unsupported");
  if (network === "host" || network === "none" || network === "bridge" || network.startsWith("container:")) lines.push(`    network_mode: ${yaml(network)}`);
  else if (network) lines.push(`    networks: [${yaml(network)}]`);
  if (workdir) lines.push(`    working_dir: ${yaml(workdir)}`);
  if (user) lines.push(`    user: ${yaml(user)}`);
  if (stdinOpen) lines.push("    stdin_open: true");
  if (tty) lines.push("    tty: true");
  if (init) lines.push("    init: true");
  if (readOnly) lines.push("    read_only: true");
  if (privileged) lines.push("    privileged: true");
  if (capAdd.length) lines.push("    cap_add:", ...capAdd.map(item => `      - ${yaml(item)}`));
  if (capDrop.length) lines.push("    cap_drop:", ...capDrop.map(item => `      - ${yaml(item)}`));
  if (command.length) lines.push(`    command: [${command.map(yaml).join(", ")}]`);
  if (network && !["host", "none", "bridge"].includes(network) && !network.startsWith("container:")) lines.push("networks:", `  ${yaml(network)}:`, "    external: true", `    name: ${yaml(network)}`);
  return lines.join("\n");
}

export default function Page() {
  const [lang, setLang] = useState<keyof typeof T>("en");
  const [input, setInput] = useState("");
  const [out, setOut] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const t = T[lang];
  const copy = async () => {
    if (!out || !navigator.clipboard?.writeText) { setMessage(t.copyFail); return; }
    try { await navigator.clipboard.writeText(out); setMessage(t.copyOk); } catch { setMessage(t.copyFail); }
  };
  return <main className="mx-auto max-w-4xl min-w-0 px-4 py-10"><div className="flex flex-wrap items-start justify-between gap-3"><h1 className="min-w-0 text-3xl font-bold">{t.title}</h1><select aria-label={t.language} value={lang} onChange={e => setLang(e.target.value as keyof typeof T)} className="min-h-11 min-w-0 max-w-full rounded border bg-transparent px-2 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 sm:ml-auto"><option value="en">English</option><option value="zh-CN">简体中文</option><option value="zh-TW">繁體中文</option><option value="ja">日本語</option><option value="es">Español</option></select></div><p className="mt-2 text-gray-600 dark:text-gray-300">{t.desc}</p><section className="mt-6 min-w-0 space-y-4 rounded-xl border p-5"><label className="block min-w-0 font-medium">{t.input}<textarea aria-invalid={!!error} aria-describedby={error ? "docker-run-error" : undefined} value={input} onChange={e => { setInput(e.target.value); setOut(""); setError(""); setMessage(""); }} rows={5} className="mt-2 block min-h-11 min-w-0 w-full rounded border bg-transparent p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900" /></label><div className="flex flex-wrap gap-2"><button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900" onClick={() => { try { setOut(convertDockerRun(input)); setError(""); setMessage(/(?:^|\s)(?:-e|--env)(?:=|\s)[^\s=]*(?:PASSWORD|TOKEN|SECRET|KEY)/i.test(input) ? t.sensitive : ""); } catch { setOut(""); setError(t.error); setMessage(""); } }}>{t.convert}</button><button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900" onClick={() => { setInput("docker run -d --name web -p 8080:80 -e MODE=prod nginx:alpine"); setOut(""); setError(""); setMessage(""); }}>{t.example}</button><button type="button" className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900" onClick={() => { setInput(""); setOut(""); setError(""); setMessage(""); }}>{t.clear}</button><button type="button" disabled={!out} className="min-h-11 rounded border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 disabled:opacity-50" onClick={() => void copy()}>{t.copy}</button></div>{error && <p id="docker-run-error" role="alert" className="text-red-600 dark:text-red-400">{error}</p>}<label className="block min-w-0 font-medium">{t.compose}<textarea readOnly value={out} rows={12} className="mt-2 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800" /></label>{message && <p role="status" aria-live="polite">{message}</p>}<p className="text-sm text-gray-500 dark:text-gray-400">{t.hint}</p></section></main>;
}
