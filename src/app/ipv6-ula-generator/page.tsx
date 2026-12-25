"use client";
import { useEffect, useRef, useState } from "react";

const T = {
  en: { title: "IPv6 ULA Generator", desc: "Create a random RFC 4193 local IPv6 prefix using Web Crypto.", generate: "Generate", globalId: "Global ID", subnet: "Subnet ID (hex, optional)", interface: "Interface ID (hex, optional)", prefix: "ULA /48 prefix", address: "Example /64 address", copyGlobal: "Copy Global ID", copySubnet: "Copy subnet ID", copyInterface: "Copy interface ID", copyPrefix: "Copy prefix", copyAddress: "Copy address", copied: "Copied.", copyFail: "Clipboard unavailable; select the value manually.", error: "Secure random generation is unavailable or an ID is invalid.", note: "ULA is for local use, not public routing. A random prefix is not guaranteed globally unique.", language: "Language" },
  "zh-CN": { title: "IPv6 ULA 生成器", desc: "使用 Web Crypto 创建随机 RFC 4193 本地 IPv6 前缀。", generate: "生成", globalId: "Global ID", subnet: "子网 ID（十六进制，可选）", interface: "接口 ID（十六进制，可选）", prefix: "ULA /48 前缀", address: "示例 /64 地址", copyGlobal: "复制 Global ID", copySubnet: "复制子网 ID", copyInterface: "复制接口 ID", copyPrefix: "复制前缀", copyAddress: "复制地址", copied: "已复制。", copyFail: "剪贴板不可用，请手动选择地址。", error: "安全随机生成不可用或 ID 无效。", note: "ULA 用于本地网络，不用于公网路由。随机前缀不保证全球唯一。", language: "语言" },
  "zh-TW": { title: "IPv6 ULA 產生器", desc: "使用 Web Crypto 建立隨機 RFC 4193 本機 IPv6 前綴。", generate: "產生", globalId: "Global ID", subnet: "子網路 ID（十六進位，可選）", interface: "介面 ID（十六進位，可選）", prefix: "ULA /48 前綴", address: "範例 /64 位址", copyGlobal: "複製 Global ID", copySubnet: "複製子網路 ID", copyInterface: "複製介面 ID", copyPrefix: "複製前綴", copyAddress: "複製位址", copied: "已複製。", copyFail: "剪貼簿不可用，請手動選取位址。", error: "安全隨機產生不可用或 ID 無效。", note: "ULA 用於本機網路，不供公網路由。隨機前綴不保證全球唯一。", language: "語言" },
  ja: { title: "IPv6 ULA 生成", desc: "Web Crypto で RFC 4193 のランダムなローカル IPv6 プレフィックスを作成します。", generate: "生成", globalId: "Global ID", subnet: "サブネット ID（16進数、任意）", interface: "インターフェース ID（16進数、任意）", prefix: "ULA /48 プレフィックス", address: "例 /64 アドレス", copyGlobal: "Global ID をコピー", copySubnet: "サブネット ID をコピー", copyInterface: "インターフェース ID をコピー", copyPrefix: "プレフィックスをコピー", copyAddress: "アドレスをコピー", copied: "コピーしました。", copyFail: "クリップボードを利用できません。値を手動で選択してください。", error: "安全な乱数生成が利用できないか、ID が無効です。", note: "ULA はローカル用であり公開ルーティング用ではありません。全世界での一意性は保証されません。", language: "言語" },
  es: { title: "Generador IPv6 ULA", desc: "Crea un prefijo IPv6 local RFC 4193 aleatorio con Web Crypto.", generate: "Generar", globalId: "ID global", subnet: "ID de subred (hex, opcional)", interface: "ID de interfaz (hex, opcional)", prefix: "Prefijo ULA /48", address: "Dirección de ejemplo /64", copyGlobal: "Copiar ID global", copySubnet: "Copiar ID de subred", copyInterface: "Copiar ID de interfaz", copyPrefix: "Copiar prefijo", copyAddress: "Copiar dirección", copied: "Copiado.", copyFail: "El portapapeles no está disponible; selecciona el valor manualmente.", error: "La generación segura no está disponible o el ID no es válido.", note: "ULA es para uso local, no para enrutamiento público. No se garantiza unicidad global.", language: "Idioma" },
} as const;

type Ula = { globalId: string; subnet: string; interfaceId: string; prefix: string; address: string };
function makeUla(subnet = "", interfaceId = ""): Ula {
  if (!/^[0-9a-fA-F]{0,4}$/.test(subnet) || !/^[0-9a-fA-F]{0,16}$/.test(interfaceId)) throw Error("id");
  if (typeof crypto === "undefined" || typeof crypto.getRandomValues !== "function") throw Error("crypto");
  const bytes = new Uint8Array(5);
  crypto.getRandomValues(bytes);
  const globalId = Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
  const first = `fd${globalId.slice(0, 2)}:${globalId.slice(2, 6)}:${globalId.slice(6, 10)}`;
  const normalizedSubnet = subnet ? subnet.toLowerCase().padStart(4, "0") : "0000";
  const normalizedInterface = interfaceId ? interfaceId.toLowerCase().padStart(16, "0") : "0000000000000001";
  return { globalId, subnet: normalizedSubnet, interfaceId: normalizedInterface, prefix: `${first}::/48`, address: `${first}:${normalizedSubnet}:${normalizedInterface.slice(0, 4)}:${normalizedInterface.slice(4, 8)}:${normalizedInterface.slice(8, 12)}:${normalizedInterface.slice(12)}/64` };
}

export default function Page() {
  const [lang, setLang] = useState<keyof typeof T>("en");
  const [subnet, setSubnet] = useState("");
  const [interfaceId, setInterfaceId] = useState("");
  const [result, setResult] = useState<Ula | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const copyRequest = useRef(0);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resetCopy = () => {
    copyRequest.current++;
    if (copyTimer.current !== null) clearTimeout(copyTimer.current);
    copyTimer.current = null;
    setCopiedValue(null);
  };
  useEffect(() => () => {
    copyRequest.current++;
    if (copyTimer.current !== null) clearTimeout(copyTimer.current);
  }, []);
  const t = T[lang];
  const generate = () => { resetCopy(); try { setResult(makeUla(subnet, interfaceId)); setError(""); setMessage(""); } catch { setResult(null); setError(t.error); setMessage(""); } };
  const copy = async (value: string) => {
    const request = ++copyRequest.current;
    if (copyTimer.current !== null) clearTimeout(copyTimer.current);
    copyTimer.current = null;
    setCopiedValue(null);
    setMessage("");
    if (!value || !navigator.clipboard?.writeText) { if (request === copyRequest.current) setMessage(t.copyFail); return; }
    try {
      await navigator.clipboard.writeText(value);
      if (request !== copyRequest.current) return;
      setCopiedValue(value);
      setMessage(t.copied);
      copyTimer.current = setTimeout(() => {
        if (request === copyRequest.current) {
          setCopiedValue(null);
          setMessage("");
        }
        copyTimer.current = null;
      }, 1800);
    } catch { if (request === copyRequest.current) setMessage(t.copyFail); }
  };
  return <main className="mx-auto max-w-3xl px-4 py-10"><div className="flex justify-between gap-4"><h1 className="text-3xl font-bold">{t.title}</h1><select aria-label={t.language} value={lang} onChange={e => { resetCopy(); setLang(e.target.value as keyof typeof T); setMessage(""); }} className="rounded border bg-transparent"><option value="en">English</option><option value="zh-CN">简体中文</option><option value="zh-TW">繁體中文</option><option value="ja">日本語</option><option value="es">Español</option></select></div><p className="mt-2 text-gray-600 dark:text-gray-300">{t.desc}</p><section className="mt-6 space-y-4 rounded-xl border p-5"><label className="block">{t.subnet}<input value={subnet} onChange={e => { resetCopy(); setSubnet(e.target.value); setResult(null); setError(""); setMessage(""); }} maxLength={4} className="mt-2 block w-full rounded border bg-transparent p-3 font-mono" /></label><label className="block">{t.interface}<input value={interfaceId} onChange={e => { resetCopy(); setInterfaceId(e.target.value); setResult(null); setError(""); setMessage(""); }} maxLength={16} className="mt-2 block w-full rounded border bg-transparent p-3 font-mono" /></label><button className="rounded border px-4 py-2" onClick={generate}>{t.generate}</button>{error && <p role="alert">{error}</p>}{result && <div className="space-y-3"><label className="block">{t.globalId}<input readOnly value={result.globalId} className="mt-2 block w-full rounded border bg-gray-50 p-3 font-mono dark:bg-gray-800" /></label><button className="rounded border px-4 py-2" onClick={() => void copy(result.globalId)}>{copiedValue===result.globalId?`${t.copyGlobal} ✓`:t.copyGlobal}</button><label className="block">{t.prefix}<input readOnly value={result.prefix} className="mt-2 block w-full rounded border bg-gray-50 p-3 font-mono dark:bg-gray-800" /></label><button className="rounded border px-4 py-2" onClick={() => void copy(result.prefix)}>{copiedValue===result.prefix?`${t.copyPrefix} ✓`:t.copyPrefix}</button><label className="block">{t.subnet}<input readOnly value={result.subnet} className="mt-2 block w-full rounded border bg-gray-50 p-3 font-mono dark:bg-gray-800" /></label><button className="rounded border px-4 py-2" onClick={() => void copy(result.subnet)}>{copiedValue===result.subnet?`${t.copySubnet} ✓`:t.copySubnet}</button><label className="block">{t.interface}<input readOnly value={result.interfaceId} className="mt-2 block w-full rounded border bg-gray-50 p-3 font-mono dark:bg-gray-800" /></label><button className="rounded border px-4 py-2" onClick={() => void copy(result.interfaceId)}>{copiedValue===result.interfaceId?`${t.copyInterface} ✓`:t.copyInterface}</button><label className="block">{t.address}<input readOnly value={result.address} className="mt-2 block w-full rounded border bg-gray-50 p-3 font-mono dark:bg-gray-800" /></label><button className="rounded border px-4 py-2" onClick={() => void copy(result.address)}>{copiedValue===result.address?`${t.copyAddress} ✓`:t.copyAddress}</button></div>}{message && <p role="status">{message}</p>}<p className="text-sm text-gray-500">{t.note}</p></section></main>;
}
