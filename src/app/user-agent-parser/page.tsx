"use client";

import { useRef, useState } from "react";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

type Parsed = { browser: string; version: string; os: string; platform: string; engine: string };
type Example = { label: string; value: string };

function parseUA(ua: string): Parsed {
  let browser = "Unknown";
  let version = "Unknown";
  const rules: [RegExp, string][] = [
    [/(?:EdgA?|EdgiOS|Edge)\/([\d.]+)/, "Microsoft Edge"],
    [/Opera\/[\d.]+.*Version\/([\d.]+)/, "Opera"],
    [/(?:OPR|OPiOS|Opera)\/([\d.]+)/, "Opera"],
    [/SamsungBrowser\/([\d.]+)/, "Samsung Internet"],
    [/(?:CriOS|Chrome)\/([\d.]+)/, "Google Chrome"],
    [/(?:FxiOS|Firefox)\/([\d.]+)/, "Mozilla Firefox"],
    [/Version\/([\d.]+).*Safari/, "Safari"],
    [/Chromium\/([\d.]+)/, "Chromium"],
  ];
  for (const [pattern, name] of rules) {
    const match = pattern.exec(ua);
    if (match) { browser = name; version = match[1]; break; }
  }

  let os = "Unknown";
  let platform = "Unknown";
  if (/Android/.test(ua)) {
    os = "Android";
    platform = /(?:Android [\d.]+;\s*([^;)]+))/.exec(ua)?.[1]?.trim() || "Android device (unspecified)";
  } else if (/iPhone|iPad|iPod/.test(ua)) {
    os = "iOS";
    platform = /iPad/.test(ua) ? "iPad" : /iPod/.test(ua) ? "iPod" : "iPhone";
  } else if (/Mac OS X/.test(ua) && /Macintosh/.test(ua) && /Mobile\//.test(ua)) {
    os = "iOS";
    platform = "iPadOS (desktop-mode UA)";
  } else if (/Windows NT/.test(ua)) {
    os = "Windows";
    const nt = /Windows NT ([\d.]+)/.exec(ua)?.[1];
    platform = nt ? `Windows NT ${nt}` : "Windows (version unspecified)";
  } else if (/Mac OS X/.test(ua)) {
    os = "macOS";
    platform = (/Mac OS X ([\d_]+)/.exec(ua)?.[1] || "version unspecified").replace(/_/g, ".");
  } else if (/Linux/.test(ua)) {
    os = "Linux";
    platform = /X11/.test(ua) ? "Linux (X11)" : "Linux (details unspecified)";
  }

  const webkit = /AppleWebKit\/([\d.]+)/.exec(ua)?.[1];
  const chromiumVersion = /(?:Chrome|Chromium)\/([\d.]+)/.exec(ua)?.[1];
  const geckoVersion = /rv:([\d.]+)/.exec(ua)?.[1];
  const geckoToken = /Gecko\//.test(ua);
  let engine = "Unknown";
  if (os === "iOS" && webkit) engine = `WebKit (AppleWebKit ${webkit})`;
  else if (browser === "Microsoft Edge" && /\bEdge\/[\d.]+/.test(ua) && !/Edg(?:A|iOS)?\//.test(ua)) engine = "EdgeHTML (legacy Microsoft Edge)";
  else if (browser === "Opera" && /\bOpera\/[\d.]+/.test(ua) && !/(?:OPR|OPiOS)\//.test(ua)) {
    const prestoVersion = /Presto\/([\d.]+)/.exec(ua)?.[1];
    engine = prestoVersion ? `Presto ${prestoVersion}` : "Legacy Opera engine (version unavailable)";
  } else if (browser === "Google Chrome" || browser === "Chromium" || browser === "Microsoft Edge" || browser === "Samsung Internet" || (browser === "Opera" && /(?:OPR|OPiOS)\//.test(ua))) {
    engine = chromiumVersion ? `Blink (Chromium ${chromiumVersion})` : "Blink (Chromium-based; version unavailable)";
  } else if (browser === "Mozilla Firefox") engine = `Gecko${geckoVersion ? ` ${geckoVersion}` : ""}`;
  else if (browser === "Safari" && webkit) engine = `WebKit (AppleWebKit ${webkit})`;
  else if (geckoToken) engine = geckoVersion ? `Gecko ${geckoVersion}` : "Gecko (version unspecified)";
  else if (webkit) engine = `AppleWebKit ${webkit} (engine family uncertain)`;
  return { browser, version, os, platform, engine };
}

const examples: Example[] = [
  { label: "Chrome on Windows", value: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36" },
  { label: "Edge on Windows", value: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 Edg/120.0.2210.61" },
  { label: "Legacy Edge on Windows", value: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/42.0.2311.135 Safari/537.36 Edge/12.10240" },
  { label: "Firefox on Linux", value: "Mozilla/5.0 (X11; Linux x86_64; rv:121.0) Gecko/20100101 Firefox/121.0" },
  { label: "Safari on macOS", value: "Mozilla/5.0 (Macintosh; Intel Mac OS X 13_6) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Safari/605.1.15" },
  { label: "Safari on iPhone", value: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1" },
  { label: "Safari on iPad (desktop mode)", value: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1" },
  { label: "Chrome on Android", value: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.6099.144 Mobile Safari/537.36" },
];
export default function Page(){const[ua,setUA]=useState("");const[error,setError]=useState("");const[msg,setMsg]=useState("");const copyRequest=useRef(0);const tooLong=ua.length>2048;const parsed=ua.trim()&&!tooLong?parseUA(ua):null;async function copy(){const request=++copyRequest.current;try{if(!navigator.clipboard?.writeText)throw new Error("Clipboard unavailable");await navigator.clipboard.writeText(JSON.stringify({input:ua,result:parsed},null,2));if(request===copyRequest.current){setMsg("Result copied to clipboard.");setError("")}}catch{if(request===copyRequest.current)setError("Clipboard unavailable. Select and copy the result manually.")}}return <main className="container mx-auto max-w-3xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">User-Agent Parser</h1><p className="text-gray-600 dark:text-gray-400">Paste a User-Agent string for a best-effort local interpretation. Do not treat it as verified identity.</p><PrivacyBadge localProcessing/></header><section className="space-y-4 rounded-2xl border bg-white p-6 dark:bg-gray-900"><label className="block min-w-0 font-medium">User-Agent text<textarea aria-describedby={tooLong?"ua-help ua-error":"ua-help"} aria-invalid={tooLong?true:undefined} value={ua} onChange={e=>{copyRequest.current+=1;setUA(e.target.value);setError("");setMsg("")}} rows={4} className="mt-2 block min-h-11 min-w-0 max-w-full w-full rounded border bg-gray-50 p-3 font-mono dark:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:focus-visible:outline-violet-300" placeholder="Paste an example User-Agent"/></label><p id="ua-help" className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">Maximum 2,048 characters. No browser User-Agent is collected automatically.</p>{tooLong&&<p id="ua-error" role="alert" className="text-red-600 dark:text-red-400">Input exceeds the 2,048-character limit. Shorten it before parsing.</p>}<div className="flex flex-wrap items-center gap-4"><label className="min-w-0 text-sm">Example<select className="ml-2 min-h-11 max-w-full rounded border bg-gray-50 p-2 dark:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:focus-visible:outline-violet-300" defaultValue="" onChange={e=>{const sample=examples.find(item=>item.label===e.target.value);if(sample){copyRequest.current+=1;setUA(sample.value);setError("");setMsg("")}}}><option value="">Choose an example</option>{examples.map(item=><option key={item.label} value={item.label}>{item.label}</option>)}</select></label><button type="button" className="min-h-11 rounded px-3 text-violet-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:focus-visible:outline-violet-300" onClick={()=>{copyRequest.current+=1;setUA("");setError("");setMsg("")}}>Clear input</button><button type="button" className="min-h-11 rounded px-3 text-violet-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:focus-visible:outline-violet-300 disabled:opacity-50" onClick={copy} disabled={!parsed}>Copy result</button></div>{!ua.trim()&&!tooLong&&<p role="status">Paste a User-Agent string or choose an example to see local clues.</p>}{parsed&&<><p className="text-sm text-gray-500 dark:text-gray-400">Input (verbatim):</p><pre className="whitespace-pre-wrap break-all rounded border p-3 font-mono text-sm">{ua}</pre><dl className="grid gap-3 sm:grid-cols-2">{Object.entries(parsed).map(([k,v])=><div key={k} className="rounded border p-3"><dt className="text-sm text-gray-500 dark:text-gray-400">{k}</dt><dd className="break-words">{v}</dd></div>)}</dl></>}{error&&<p role="alert" className="text-red-600 dark:text-red-400">{error}</p>}{msg&&<p role="status" aria-live="polite">{msg}</p>}<p className="text-sm text-gray-600 dark:text-gray-400">UA strings are user-controlled and may be forged, shortened, or incomplete. These limited heuristics are not authentication, fingerprinting, or a security assessment.</p></section><div className="mt-10"><RelatedTools currentPath="/user-agent-parser"/></div></main>}
