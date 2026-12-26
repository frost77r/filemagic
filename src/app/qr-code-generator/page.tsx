"use client";
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

export default function QrCodeGenerator() {
  const { t } = useI18n();
  const [mode, setMode] = useState<"text" | "wifi">("text");
  const [text, setText] = useState("");
  const [ssid, setSsid] = useState("");
  const [password, setPassword] = useState("");
  const [security, setSecurity] = useState("WPA");
  const [hidden, setHidden] = useState(false);
  const [size, setSize] = useState(320);
  const [level, setLevel] = useState<"L"|"M"|"Q"|"H">("M");
  const [foreground, setForeground] = useState("#111827");
  const [background, setBackground] = useState("#ffffff");
  const [dataUrl, setDataUrl] = useState("");
  const [error, setError] = useState("");
  const escapeWifi = (s: string) => s.replace(/[\\;,:\"]/g, "\\$&");
  const value = mode === "text" ? text : `WIFI:T:${security};S:${escapeWifi(ssid)};${security === "nopass" ? "" : `P:${escapeWifi(password)};`}H:${hidden ? "true" : "false"};;`;
  useEffect(() => {
    let live = true;
    if (!value.trim()) { setDataUrl(""); setError(""); return; }
    QRCode.toDataURL(value, { width: size, margin: 2, errorCorrectionLevel: level, color: { dark: foreground, light: background } })
      .then((url) => { if (live) { setDataUrl(url); setError(""); } })
      .catch(() => { if (live) { setDataUrl(""); setError(t("qr.error")); } });
    return () => { live = false; };
  }, [value, size, level, foreground, background, t]);
  const download = () => { if (!dataUrl) return; const a = document.createElement("a"); a.href = dataUrl; a.download = "filemagic-qr.png"; a.click(); };
  return <main className="container mx-auto px-4 py-12 max-w-4xl">
    <header className="text-center mb-10"><h1 className="text-4xl font-extrabold mb-3">{t("qr.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("qr.subtitle")}</p><PrivacyBadge localProcessing /></header>
    <section className="grid min-w-0 gap-6 md:grid-cols-2">
      <div className="min-w-0 space-y-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <fieldset className="min-w-0">
          <legend className="sr-only">{t("qr.title")}</legend>
          <div className="flex flex-wrap gap-3"><button type="button" aria-pressed={mode === "text"} className={`min-h-11 px-4 py-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 ${mode === "text" ? "bg-primary-600 text-white" : "bg-gray-100 dark:bg-gray-800"}`} onClick={() => setMode("text")}>{t("qr.textMode")}</button><button type="button" aria-pressed={mode === "wifi"} className={`min-h-11 px-4 py-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 ${mode === "wifi" ? "bg-primary-600 text-white" : "bg-gray-100 dark:bg-gray-800"}`} onClick={() => setMode("wifi")}>{t("qr.wifiMode")}</button></div>
        </fieldset>
        {mode === "text" ? <label className="block text-sm font-medium">{t("qr.content")}<textarea value={text} onChange={e=>setText(e.target.value)} rows={5} className="min-h-11 min-w-0 w-full rounded-xl border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800" /></label> : <div className="space-y-3">
          <label className="block text-sm">{t("qr.ssid")}<input value={ssid} onChange={e=>setSsid(e.target.value)} className="min-h-11 min-w-0 w-full rounded-lg border bg-gray-50 p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800" /></label>
          <label className="block text-sm">{t("qr.security")}<select value={security} onChange={e=>setSecurity(e.target.value)} className="min-h-11 min-w-0 w-full rounded-lg border bg-gray-50 p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800"><option value="WPA">WPA/WPA2</option><option value="WEP">WEP</option><option value="nopass">{t("qr.open")}</option></select></label>
          {security !== "nopass" && <label className="block text-sm">{t("qr.password")}<input type="password" autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)} className="min-h-11 min-w-0 w-full rounded-lg border bg-gray-50 p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800" /></label>}
          <label className="flex min-h-11 items-center gap-2"><input type="checkbox" checked={hidden} onChange={e=>setHidden(e.target.checked)} className="size-4 accent-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" />{t("qr.hidden")}</label>
        </div>}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2"><label className="text-sm">{t("qr.size")}<input type="number" min="128" max="1024" value={size} onChange={e=>setSize(Math.max(128,Math.min(1024,Number(e.target.value)||128)))} className="min-h-11 min-w-0 w-full rounded-lg border bg-gray-50 p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800" /></label><label className="text-sm">{t("qr.level")}<select value={level} onChange={e=>setLevel(e.target.value as typeof level)} className="min-h-11 min-w-0 w-full rounded-lg border bg-gray-50 p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800">{["L","M","Q","H"].map(x=><option key={x}>{x}</option>)}</select></label></div>
        <div className="flex flex-wrap gap-6"><label className="text-sm">{t("qr.foreground")}<input aria-label={t("qr.foreground")} type="color" value={foreground} onChange={e=>setForeground(e.target.value)} className="mt-2 block size-11 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" /></label><label className="text-sm">{t("qr.background")}<input aria-label={t("qr.background")} type="color" value={background} onChange={e=>setBackground(e.target.value)} className="mt-2 block size-11 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" /></label></div>
      </div>
      <div className="flex min-h-80 min-w-0 flex-col items-center justify-center gap-4 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">{dataUrl ? <img src={dataUrl} width={size} height={size} alt={t("qr.preview")} className="h-auto max-w-full" /> : <p className="text-gray-500 dark:text-gray-400">{t("qr.empty")}</p>}{error && <p role="alert" className="text-red-600 dark:text-red-400">{error}</p>}<button type="button" disabled={!dataUrl} onClick={download} className="min-h-11 rounded-full bg-primary-600 px-5 py-2 text-white disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900">{t("qr.download")}</button></div>
    </section><p className="mt-6 text-sm text-gray-500 dark:text-gray-400 text-center">{t("qr.note")}</p><div className="max-w-3xl mx-auto mt-12"><RelatedTools currentPath="/qr-code-generator" /></div>
  </main>;
}
