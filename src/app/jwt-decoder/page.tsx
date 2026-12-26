"use client";
import { useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
function decodePart(part: string) {
  if (!/^[A-Za-z0-9_-]*$/.test(part) || part.length % 4 === 1) throw new Error("Invalid base64url segment");
  const normalized = part.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(part.length / 4) * 4, "=");
  const bytes = Uint8Array.from(atob(normalized), c => c.charCodeAt(0));
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}
function canonicalDecimal(value: string) {
  const match = /^(-?)(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(value);
  if (!match) return null;
  const fraction = match[3] || "";
  let digits = `${match[2]}${fraction}`.replace(/^0+/, "");
  if (!digits) return "0";
  let exponent = Number(match[4] || 0) - fraction.length;
  while (digits.endsWith("0")) { digits = digits.slice(0, -1); exponent += 1; }
  return `${match[1]}${digits}e${exponent}`;
}
function rejectRoundedJsonNumbers(source: string) {
  let inString = false;
  let escaped = false;
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') inString = false;
      continue;
    }
    if (char === '"') { inString = true; continue; }
    if (char === "-" || (char >= "0" && char <= "9")) {
      const token = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/.exec(source.slice(i))?.[0];
      if (token) {
        const parsed = Number(token);
        if (!Number.isFinite(parsed) || Object.is(parsed, -0) || canonicalDecimal(token) !== canonicalDecimal(String(parsed))) throw new Error("Rounded JSON number");
        i += token.length - 1;
      }
    }
  }
}
function parsePart(part: string) {
  const text = decodePart(part);
  rejectRoundedJsonNumbers(text);
  const parsed: unknown = JSON.parse(text);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("JWT JSON segment must be an object");
  return { value: JSON.stringify(parsed, null, 2), object: parsed as Record<string, unknown> };
}
export default function JwtDecoder() { const { t } = useI18n(); const [token,setToken]=useState(""); const [header,setHeader]=useState(""); const [payload,setPayload]=useState(""); const [signature,setSignature]=useState(""); const [error,setError]=useState(""); const [claims,setClaims]=useState<Record<string,unknown> | null>(null);
 function decode(raw=token){setError("");setHeader("");setPayload("");setSignature("");setClaims(null);const value=raw.trim();if(!value)return;if(value.length>1024*1024){setError(t("jwt.tooLarge"));return;}const parts=value.split(".");if(parts.length!==3){setError(t("jwt.parts"));return;}if(!/^[A-Za-z0-9_-]*$/.test(parts[2])||parts[2].length%4===1){setError(t("jwt.invalid"));return;}try{const h=parsePart(parts[0]);const p=parsePart(parts[1]);setHeader(h.value);setPayload(p.value);setSignature(parts[2]);setClaims(p.object);}catch{setError(t("jwt.invalid"));}}
 const claimTime=(key:string)=>{const value=claims?.[key];if(typeof value!=="number"||!Number.isFinite(value))return null;const date=new Date(Math.abs(value)>1e12?value:value*1000);return Number.isFinite(date.getTime())?date:null;};
 const claimDate=(key:string)=>claimTime(key)?.toLocaleString() ?? null;
 return <main className="container mx-auto max-w-4xl px-4 py-12"><header className="text-center mb-10"><h1 className="text-4xl font-extrabold mb-3">{t("jwt.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("jwt.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="space-y-5 rounded-2xl border bg-white p-6 dark:bg-gray-900"><label className="block font-medium">{t("jwt.input")}<textarea aria-label={t("jwt.input")} value={token} onChange={e=>{setToken(e.target.value);decode(e.target.value)}} rows={6} spellCheck={false} className="mt-2 block min-h-11 min-w-0 w-full max-w-full rounded-lg border bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" /></label>{error&&<p role="alert" className="text-red-600 dark:text-red-400">{error}</p>}{header&&<><div className="grid gap-4 md:grid-cols-2"><label className="min-w-0 font-medium">{t("jwt.header")}<textarea aria-label={t("jwt.header")} readOnly value={header} rows={8} className="mt-2 block min-h-11 min-w-0 w-full max-w-full rounded-lg border bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" /></label><label className="min-w-0 font-medium">{t("jwt.payload")}<textarea aria-label={t("jwt.payload")} readOnly value={payload} rows={8} className="mt-2 block min-h-11 min-w-0 w-full max-w-full rounded-lg border bg-gray-50 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-700 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 dark:bg-gray-800 dark:focus-visible:ring-offset-gray-900" /></label></div><div><p className="font-medium">{t("jwt.signature")}</p><code className="mt-2 block break-all rounded bg-gray-100 dark:bg-gray-800 p-3">{signature}</code></div>{["iat","nbf","exp"].map(key=>claimDate(key)&&<p key={key} className={key==="exp"&&claimTime(key)!.getTime()<Date.now()?"text-red-600 dark:text-red-400":"text-gray-600 dark:text-gray-400"}>{key}: {claimDate(key)}</p>)}</>}<p className="text-sm text-amber-700 dark:text-amber-400">{t("jwt.warning")}</p></section><div className="mt-10"><RelatedTools currentPath="/jwt-decoder"/></div></main>; }

export {};
