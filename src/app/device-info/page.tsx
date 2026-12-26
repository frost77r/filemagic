"use client";

import { useCallback, useEffect, useState } from "react";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

type Info = { label: string; value: string }[];
function readInfo(): Info {
  let nav: (Navigator & { userAgentData?: { brands?: { brand: string; version: string }[]; mobile?: boolean; platform?: string } }) | undefined;
  try { nav = globalThis.navigator; } catch { /* Navigator access can be restricted by embedded browser contexts. */ }
  const value = (v: unknown) => v === undefined || v === null || v === "" ? "Not available" : String(v);
  const read = (getter: () => unknown) => {
    try { return value(getter()); } catch { return "Not available"; }
  };
  let timeZone = "Not available";
  try { timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Not available"; } catch { /* Intl may be restricted or unavailable in an embedded browser. */ }
  let display: Screen | undefined;
  try { display = typeof globalThis.screen === "undefined" ? undefined : globalThis.screen; } catch { /* Screen access can be restricted by embedded browser contexts. */ }
  return [
    { label: "User agent", value: read(() => nav?.userAgent) },
    { label: "UA Client Hints brands", value: read(() => nav?.userAgentData?.brands?.map(b => `${b.brand} ${b.version}`).join(", ")) },
    { label: "UA Client Hints platform", value: read(() => nav?.userAgentData?.platform) },
    { label: "UA Client Hints mobile", value: read(() => nav?.userAgentData?.mobile) },
    { label: "Language", value: read(() => nav?.language) },
    { label: "Languages", value: read(() => nav?.languages?.length ? nav.languages.join(", ") : undefined) },
    { label: "Platform", value: read(() => nav?.platform) },
    { label: "Time zone", value: timeZone },
    { label: "Screen", value: read(() => display ? `${value(display.width)} × ${value(display.height)} CSS pixels` : undefined) },
    { label: "Screen color depth", value: read(() => display ? `${value(display.colorDepth)} bits` : undefined) },
    { label: "Viewport", value: read(() => `${window.innerWidth} × ${window.innerHeight} CSS pixels`) },
    { label: "Logical CPU cores", value: read(() => nav?.hardwareConcurrency) },
    { label: "Maximum touch points", value: read(() => nav?.maxTouchPoints) },
    { label: "Online status", value: read(() => nav?.onLine) },
    { label: "Cookies enabled", value: read(() => nav?.cookieEnabled) },
    { label: "Web Crypto", value: read(() => !!globalThis.crypto?.getRandomValues) },
    { label: "Clipboard API exposed", value: read(() => !!nav?.clipboard?.writeText) },
    { label: "Share API exposed", value: read(() => !!nav?.share) },
    { label: "Service Worker API exposed", value: read(() => !!nav && "serviceWorker" in nav) },
  ];
}
export default function DeviceInfo() {
  const [items, setItems] = useState<Info>([]), [status, setStatus] = useState("");
  const refresh = useCallback(() => { setItems(readInfo()); setStatus(""); }, []);
  useEffect(() => { refresh(); window.addEventListener("resize", refresh); window.addEventListener("online", refresh); window.addEventListener("offline", refresh); return () => { window.removeEventListener("resize", refresh); window.removeEventListener("online", refresh); window.removeEventListener("offline", refresh); }; }, [refresh]);
  async function copy() { try { await navigator.clipboard.writeText(items.map(i => `${i.label}: ${i.value}`).join("\n")); setStatus("Copied current information."); } catch { setStatus("Clipboard unavailable; select and copy manually."); } }
  return <main className="container mx-auto max-w-3xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">Device Information</h1><p className="text-gray-600 dark:text-gray-400">View values exposed by this browser. No permissions are requested.</p><PrivacyBadge localProcessing /></header><section className="space-y-5 rounded-2xl border bg-white p-6 dark:bg-gray-900"><div className="flex flex-wrap gap-3"><button type="button" onClick={refresh} className="min-h-11 rounded-full bg-violet-600 px-5 py-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900">Refresh</button><button type="button" onClick={() => void copy()} disabled={!items.length} className="min-h-11 rounded-full border px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-gray-900 disabled:opacity-50">Copy summary</button></div>{status && <p role="status" className="text-violet-600 dark:text-violet-300">{status}</p>}{items.length ? <dl className="divide-y dark:divide-gray-700">{items.map(item => <div key={item.label} className="grid gap-1 py-3 sm:grid-cols-3"><dt className="font-medium">{item.label}</dt><dd className="break-all text-gray-600 dark:text-gray-300 sm:col-span-2">{item.value}</dd></div>)}</dl> : <p role="status">Reading browser-reported information…</p>}<p className="text-sm text-gray-600 dark:text-gray-400">These values can be missing, reduced, spoofed, or privacy-limited. They describe browser configuration and are not hardware authentication or a unique physical-device identification. No high-entropy hints, permissions, storage identifiers, sensors, or network requests are used.</p></section><div className="mt-10"><RelatedTools currentPath="/device-info" /></div></main>;
}
export {};
