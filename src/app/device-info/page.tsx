"use client";

import { useCallback, useEffect, useState } from "react";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

type Info = { label: string; value: string }[];
function readInfo(): Info {
  const nav = navigator as Navigator & { userAgentData?: { brands?: { brand: string; version: string }[]; mobile?: boolean; platform?: string } };
  const value = (v: unknown) => v === undefined || v === null || v === "" ? "Not available" : String(v);
  let timeZone = "Not available";
  try { timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Not available"; } catch { /* Intl may be restricted or unavailable in an embedded browser. */ }
  const display = typeof globalThis.screen === "undefined" ? undefined : globalThis.screen;
  return [
    { label: "User agent", value: value(nav.userAgent) },
    { label: "UA Client Hints brands", value: nav.userAgentData?.brands?.map(b => `${b.brand} ${b.version}`).join(", ") || "Not available" },
    { label: "UA Client Hints platform", value: value(nav.userAgentData?.platform) },
    { label: "UA Client Hints mobile", value: nav.userAgentData?.mobile === undefined ? "Not available" : String(nav.userAgentData.mobile) },
    { label: "Language", value: value(nav.language) },
    { label: "Languages", value: nav.languages?.length ? nav.languages.join(", ") : "Not available" },
    { label: "Platform", value: value(nav.platform) },
    { label: "Time zone", value: timeZone },
    { label: "Screen", value: display ? `${value(display.width)} × ${value(display.height)} CSS pixels` : "Not available" },
    { label: "Screen color depth", value: display ? `${value(display.colorDepth)} bits` : "Not available" },
    { label: "Viewport", value: `${window.innerWidth} × ${window.innerHeight} CSS pixels` },
    { label: "Logical CPU cores", value: value(nav.hardwareConcurrency) },
    { label: "Maximum touch points", value: value(nav.maxTouchPoints) },
    { label: "Online status", value: String(nav.onLine) },
    { label: "Cookies enabled", value: String(nav.cookieEnabled) },
    { label: "Web Crypto", value: String(!!globalThis.crypto?.getRandomValues) },
    { label: "Clipboard API exposed", value: String(!!nav.clipboard?.writeText) },
    { label: "Share API exposed", value: String(!!nav.share) },
    { label: "Service Worker API exposed", value: String("serviceWorker" in nav) },
  ];
}
export default function DeviceInfo() {
  const [items, setItems] = useState<Info>([]), [status, setStatus] = useState("");
  const refresh = useCallback(() => { setItems(readInfo()); setStatus(""); }, []);
  useEffect(() => { refresh(); window.addEventListener("resize", refresh); window.addEventListener("online", refresh); window.addEventListener("offline", refresh); return () => { window.removeEventListener("resize", refresh); window.removeEventListener("online", refresh); window.removeEventListener("offline", refresh); }; }, [refresh]);
  async function copy() { try { await navigator.clipboard.writeText(items.map(i => `${i.label}: ${i.value}`).join("\n")); setStatus("Copied current information."); } catch { setStatus("Clipboard unavailable; select and copy manually."); } }
  return <main className="container mx-auto max-w-3xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">Device Information</h1><p className="text-gray-600 dark:text-gray-400">View values exposed by this browser. No permissions are requested.</p><PrivacyBadge localProcessing /></header><section className="space-y-5 rounded-2xl border bg-white p-6 dark:bg-gray-900"><div className="flex flex-wrap gap-3"><button onClick={refresh} className="rounded-full bg-violet-600 px-5 py-2 text-white">Refresh</button><button onClick={() => void copy()} disabled={!items.length} className="rounded-full border px-5 py-2 disabled:opacity-50">Copy summary</button></div>{status && <p role="status">{status}</p>}{items.length ? <dl className="divide-y dark:divide-gray-700">{items.map(item => <div key={item.label} className="grid gap-1 py-3 sm:grid-cols-3"><dt className="font-medium">{item.label}</dt><dd className="break-all text-gray-600 dark:text-gray-300 sm:col-span-2">{item.value}</dd></div>)}</dl> : <p role="status">Reading browser-reported information…</p>}<p className="text-sm text-gray-600 dark:text-gray-400">These values can be missing, reduced, spoofed, or privacy-limited. They describe browser configuration and are not hardware authentication or a unique physical-device identification. No high-entropy hints, permissions, storage identifiers, sensors, or network requests are used.</p></section><div className="mt-10"><RelatedTools currentPath="/device-info" /></div></main>;
}
export {};
