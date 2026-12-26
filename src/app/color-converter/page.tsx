"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { useI18n } from "@/lib/i18n/context";
import { Palette, Copy, Check, ShieldCheck, Zap, HelpCircle, ArrowRightLeft, Pipette, Binary, Globe, Type } from "lucide-react";
import Link from "next/link";

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const m = hex.replace("#", "").match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
  if (!m) return null;
  return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) };
}

function rgbToHex(r: number, g: number, b: number): string {
  return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");
}

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: Math.round(l * 100) };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number } {
  h /= 360; s /= 100; l /= 100;
  if (s === 0) { const v = Math.round(l * 255); return { r: v, g: v, b: v }; }
  const hue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1; if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return { r: Math.round(hue2rgb(p, q, h + 1 / 3) * 255), g: Math.round(hue2rgb(p, q, h) * 255), b: Math.round(hue2rgb(p, q, h - 1 / 3) * 255) };
}

export default function ColorConverter() {
  const { t } = useI18n();
  const [hex, setHex] = useState("#3b82f6");
  const [rgb, setRgb] = useState({ r: 59, g: 130, b: 246 });
  const [hsl, setHsl] = useState({ h: 217, s: 91, l: 60 });
  const [copied, setCopied] = useState<string | null>(null);
  const [copyError, setCopyError] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyRequest = useRef(0);

  useEffect(() => () => {
    if (copyTimer.current) clearTimeout(copyTimer.current);
  }, []);

  const syncFromHex = useCallback((val: string) => {
    copyRequest.current += 1;
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = null;
    setHex(val);
    setCopied(null);
    setCopyError(false);
    const parsed = hexToRgb(val);
    if (parsed) {
      setRgb(parsed);
      setHsl(rgbToHsl(parsed.r, parsed.g, parsed.b));
    }
  }, []);

  const syncFromRgb = useCallback((r: number, g: number, b: number) => {
    copyRequest.current += 1;
    if (![r, g, b].every(Number.isFinite)) return;
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = null;
    setCopied(null);
    setCopyError(false);
    r = Math.round(Math.max(0, Math.min(255, r)));
    g = Math.round(Math.max(0, Math.min(255, g)));
    b = Math.round(Math.max(0, Math.min(255, b)));
    setRgb({ r, g, b });
    setHex(rgbToHex(r, g, b));
    setHsl(rgbToHsl(r, g, b));
  }, []);

  const syncFromHsl = useCallback((h: number, s: number, l: number) => {
    copyRequest.current += 1;
    if (![h, s, l].every(Number.isFinite)) return;
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = null;
    setCopied(null);
    setCopyError(false);
    h = Math.round(Math.max(0, Math.min(360, h)));
    s = Math.round(Math.max(0, Math.min(100, s)));
    l = Math.round(Math.max(0, Math.min(100, l)));
    setHsl({ h, s, l });
    const result = hslToRgb(h, s, l);
    setRgb(result);
    setHex(rgbToHex(result.r, result.g, result.b));
  }, []);

  const copyValue = async (text: string, label: string) => {
    const request = ++copyRequest.current;
    if (copyTimer.current) clearTimeout(copyTimer.current);
    setCopied(null);
    try {
      await navigator.clipboard.writeText(text);
      if (request !== copyRequest.current) return;
      setCopied(label);
      setCopyError(false);
      copyTimer.current = setTimeout(() => {
        if (request === copyRequest.current) setCopied((current) => current === label ? null : current);
        copyTimer.current = null;
      }, 2000);
    } catch {
      if (request !== copyRequest.current) return;
      setCopied(null);
      setCopyError(true);
    }
  };

  const colorValid = hexToRgb(hex) !== null;
  const formats = [
    { label: "HEX", value: hex },
    { label: "RGB", value: colorValid ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : "—" },
    { label: "HSL", value: colorValid ? `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` : "—" },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-pink-600 to-purple-400 bg-clip-text text-transparent">
          {t("tools.colorConverter.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.colorConverter.subtitle")}
        </p>
      </div>

      <div className="max-w-3xl mx-auto mb-16 space-y-8">
        {/* Color Preview */}
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-2xl border-2 border-gray-200 dark:border-gray-700 shadow-inner" style={{ backgroundColor: hexToRgb(hex) ? hex : "transparent" }} />
          <div className="flex-1 grid grid-cols-3 gap-3">
            {formats.map((f) => (
              <button
                key={f.label}
                onClick={() => copyValue(f.value, f.label)}
                disabled={!colorValid}
                className="p-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-left hover:border-pink-400 transition-colors group disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{f.label}</span>
                <p className="text-sm font-mono font-medium mt-1 truncate">{f.value}</p>
                <span className="absolute top-2 right-2 opacity-0 group-hover:opacity-100">
                  {copied === f.label ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3 text-gray-400" />}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Color Picker */}
        <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 space-y-6">
          <div className="flex items-center gap-3">
            <Pipette className="w-5 h-5 text-pink-500" />
            <span className="font-bold">{t("tools.colorConverter.pickColor")}</span>
            <input
              type="color"
              value={hex}
              onChange={(e) => syncFromHex(e.target.value)}
              className="w-12 h-10 rounded-lg cursor-pointer border-0"
            />
          </div>

          {copyError && <p role="status" aria-live="polite" className="text-sm text-red-600">Clipboard unavailable. Select and copy the color value manually.</p>}
          {/* HEX Input */}
          <div>
            <label className="text-sm font-medium text-gray-500 mb-2 block">HEX</label>
            <input
              type="text"
              value={hex}
              aria-invalid={!hexToRgb(hex)}
              aria-describedby="hex-help"
              onChange={(e) => { setCopyError(false); syncFromHex(e.target.value); }}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-mono text-lg focus:ring-2 focus:ring-pink-500 outline-none"
            />
            <p id="hex-help" role={!hexToRgb(hex) ? "alert" : undefined} className={`mt-1 text-sm ${hexToRgb(hex) ? "text-gray-500" : "text-red-600"}`}>
              {hexToRgb(hex) ? "Enter a 6-digit HEX color, with or without #." : "Enter exactly 6 hexadecimal digits, with or without #."}
            </p>
          </div>

          {/* RGB Sliders */}
          <div>
            <label className="text-sm font-medium text-gray-500 mb-3 block">RGB</label>
            <div className="space-y-3">
              {(["r", "g", "b"] as const).map((ch) => (
                <div key={ch} className="flex items-center gap-3">
                  <span className="w-6 text-sm font-bold text-red-500 uppercase">{ch}</span>
                  <input
                    type="range"
                    min={0}
                    max={255}
                    value={rgb[ch]}
                    onChange={(e) => { const value = Number.parseFloat(e.target.value); if (Number.isFinite(value)) syncFromRgb(ch === "r" ? value : rgb.r, ch === "g" ? value : rgb.g, ch === "b" ? value : rgb.b); }}
                    className="flex-1 accent-red-500"
                  />
                  <input
                    type="number"
                    min={0}
                    max={255}
                    value={rgb[ch]}
                    onChange={(e) => { const value = Number.parseFloat(e.target.value); if (Number.isFinite(value)) syncFromRgb(ch === "r" ? value : rgb.r, ch === "g" ? value : rgb.g, ch === "b" ? value : rgb.b); }}
                    className="w-16 px-2 py-1 text-center rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-mono text-sm"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* HSL Sliders */}
          <div>
            <label className="text-sm font-medium text-gray-500 mb-3 block">HSL</label>
            <div className="space-y-3">
              {([
                { key: "h" as const, max: 360, color: "text-purple-500" },
                { key: "s" as const, max: 100, color: "text-blue-500" },
                { key: "l" as const, max: 100, color: "text-yellow-500" },
              ]).map(({ key, max, color }) => (
                <div key={key} className="flex items-center gap-3">
                  <span className={`w-6 text-sm font-bold uppercase ${color}`}>{key}</span>
                  <input
                    type="range"
                    min={0}
                    max={max}
                    value={hsl[key]}
                    onChange={(e) => { const value = Number.parseFloat(e.target.value); if (Number.isFinite(value)) syncFromHsl(key === "h" ? value : hsl.h, key === "s" ? value : hsl.s, key === "l" ? value : hsl.l); }}
                    className="flex-1 accent-purple-500"
                  />
                  <input
                    type="number"
                    min={0}
                    max={max}
                    value={hsl[key]}
                    onChange={(e) => { const value = Number.parseFloat(e.target.value); if (Number.isFinite(value)) syncFromHsl(key === "h" ? value : hsl.h, key === "s" ? value : hsl.s, key === "l" ? value : hsl.l); }}
                    className="w-16 px-2 py-1 text-center rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-mono text-sm"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SEO Content */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2>{t("tools.colorConverter.whyTitle")}</h2>
        <p>{t("tools.colorConverter.intro.p1")}</p>
        <p>{t("tools.colorConverter.intro.p2")}</p>

        <h3>{t("tools.colorConverter.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-4">
                <div className="w-8 h-8 bg-pink-100 dark:bg-pink-900/30 text-pink-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">{i}</div>
                <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t(`tools.colorConverter.howTo.step${i}`) }} />
              </div>
            ))}
          </div>
        </div>

        <h3>{t("tools.colorConverter.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          {[
            { icon: <ArrowRightLeft className="w-5 h-5" />, titleKey: "item1Title", descKey: "item1Desc" },
            { icon: <Pipette className="w-5 h-5" />, titleKey: "item2Title", descKey: "item2Desc" },
            { icon: <Zap className="w-5 h-5" />, titleKey: "item3Title", descKey: "item3Desc" },
            { icon: <ShieldCheck className="w-5 h-5" />, titleKey: "item4Title", descKey: "item4Desc" },
          ].map((f, i) => (
            <div key={i} className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2 mb-2 font-bold text-pink-600">{f.icon} <span>{t(`tools.colorConverter.features.${f.titleKey}`)}</span></div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t(`tools.colorConverter.features.${f.descKey}`)}</p>
            </div>
          ))}
        </div>

        <h3>{t("tools.colorConverter.privacy.title")}</h3>
        <p>{t("tools.colorConverter.privacy.desc")}</p>

        <h3 className="flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-pink-600" />
          {t("tools.colorConverter.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
              <h4 className="font-bold text-lg mb-2">{t(`tools.colorConverter.faq.q${i}`)}</h4>
              <p className="text-gray-600 dark:text-gray-400">{t(`tools.colorConverter.faq.a${i}`)}</p>
            </div>
          ))}
        </div>

        <h3>{t("tools.colorConverter.exploreMore")}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
          <Link href="/image-background-color" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-pink-400 transition-colors">
            <Palette className="w-6 h-6 text-blue-500" />
            <span className="font-medium">{t("footer.imageBackgroundColor")}</span>
          </Link>
          <Link href="/json-formatter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-pink-400 transition-colors">
            <ArrowRightLeft className="w-6 h-6 text-yellow-500" />
            <span className="font-medium">{t("footer.jsonFormatter")}</span>
          </Link>
          <Link href="/base64-converter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-pink-400 transition-colors">
            <Binary className="w-6 h-6 text-emerald-500" />
            <span className="font-medium">{t("footer.base64Converter")}</span>
          </Link>
          <Link href="/url-encoder-decoder" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-pink-400 transition-colors">
            <Globe className="w-6 h-6 text-indigo-500" />
            <span className="font-medium">{t("footer.urlEncoderDecoder")}</span>
          </Link>
          <Link href="/word-counter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-pink-400 transition-colors">
            <Type className="w-6 h-6 text-blue-500" />
            <span className="font-medium">{t("footer.wordCounter")}</span>
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
