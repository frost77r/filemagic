"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
import FileUpload from "@/components/FileUpload";
import { FileJson, Code, ShieldCheck, Zap, HelpCircle, FileStack, Download, Globe, Info, Braces, Check, Copy, AlertCircle, Maximize2, Minimize2, Binary, Palette, FileSpreadsheet } from "lucide-react";
import Link from "next/link";

const MAX_JSON_INPUT_LENGTH = 1_000_000;
const INPUT_TOO_LONG = "JSON input is limited to 1,000,000 characters.";

function rejectRoundedNumbers(source: string) {
  let inString = false;
  let escaped = false;
  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') inString = false;
      continue;
    }
    if (char === '"') { inString = true; continue; }
    if (char !== "-" && (char < "0" || char > "9")) continue;
    const token = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/.exec(source.slice(index))?.[0];
    if (!token) continue;
    const value = Number(token);
    if (!Number.isFinite(value) || Object.is(value, -0)) throw new Error("JSON number cannot be represented precisely.");
    const normalize = (text: string) => {
      const match = /^(-?)(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(text);
      if (!match) return null;
      const fraction = match[3] || "";
      let digits = `${match[2]}${fraction}`.replace(/^0+/, "") || "0";
      if (digits === "0") return `${match[1]}0e0`;
      let exponent = Number(match[4] || 0) - fraction.length;
      while (digits.length > 1 && digits.endsWith("0")) { digits = digits.slice(0, -1); exponent += 1; }
      return `${match[1]}${digits}e${exponent}`;
    };
    if (normalize(token) !== normalize(String(value))) throw new Error("JSON number cannot be represented precisely.");
    index += token.length - 1;
  }
}

export default function JsonFormatter() {
  const { t } = useI18n();
  const [jsonInput, setJsonInput] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const successTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyRequest = useRef(0);

  useEffect(() => () => {
    copyRequest.current++;
    if (successTimeout.current) clearTimeout(successTimeout.current);
  }, []);

  const clearSuccessTimeout = () => {
    if (successTimeout.current) {
      clearTimeout(successTimeout.current);
      successTimeout.current = null;
    }
  };

  const showSuccess = (message: string) => {
    clearSuccessTimeout();
    setError(null);
    setSuccess(message);
    successTimeout.current = setTimeout(() => {
      setSuccess(null);
      successTimeout.current = null;
    }, 3000);
  };

  const handleProcess = async (files: File[]) => {
    const file = files[0];
    if (!file) throw new Error("No file selected.");
    copyRequest.current++;
    clearSuccessTimeout();
    setSuccess(null);
    setError(null);
    if (file.size > MAX_JSON_INPUT_LENGTH) {
      setError(INPUT_TOO_LONG);
      throw new Error(INPUT_TOO_LONG);
    }
    const text = await file.text();
    if (text.length > MAX_JSON_INPUT_LENGTH) {
      setError(INPUT_TOO_LONG);
      throw new Error(INPUT_TOO_LONG);
    }
    setJsonInput(text);
    setError(null);
    setSuccess(null);

    try {
      rejectRoundedNumbers(text);
      const parsed = JSON.parse(text);
      const formatted = JSON.stringify(parsed, null, 2);
      setJsonInput(formatted);
      return {
        blob: new Blob([formatted], { type: "application/json" }),
        fileName: file.name.toLowerCase().endsWith(".json") ? file.name : `${file.name}.json`,
      };
    } catch {
      setError("Invalid JSON file content.");
      throw new Error("Invalid JSON file content.");
    }
  };

  const parseInput = () => {
    if (!jsonInput.trim()) throw new Error("Enter JSON first.");
    if (jsonInput.length > MAX_JSON_INPUT_LENGTH) {
      throw new Error(INPUT_TOO_LONG);
    }
    rejectRoundedNumbers(jsonInput);
    return JSON.parse(jsonInput);
  };

  const handleFormat = () => {
    setSuccess(null);
    copyRequest.current++;
    try {
      const parsed = parseInput();
      const formatted = JSON.stringify(parsed, null, 2);
      if (formatted.length > MAX_JSON_INPUT_LENGTH) throw new Error(INPUT_TOO_LONG);
      setJsonInput(formatted);
      showSuccess("JSON formatted successfully!");
    } catch (err: unknown) {
      clearSuccessTimeout();
      setSuccess(null);
      setError(`Invalid JSON: ${err instanceof Error ? err.message : "Unknown error"}`);
    }
  };

  const handleMinify = () => {
    setSuccess(null);
    copyRequest.current++;
    try {
      const parsed = parseInput();
      const minified = JSON.stringify(parsed);
      if (minified.length > MAX_JSON_INPUT_LENGTH) throw new Error(INPUT_TOO_LONG);
      setJsonInput(minified);
      showSuccess("JSON minified successfully!");
    } catch (err: unknown) {
      clearSuccessTimeout();
      setSuccess(null);
      setError(`Invalid JSON: ${err instanceof Error ? err.message : "Unknown error"}`);
    }
  };

  const handleValidate = () => {
    setSuccess(null);
    copyRequest.current++;
    try {
      parseInput();
      showSuccess("JSON is valid!");
    } catch (err: unknown) {
      clearSuccessTimeout();
      setSuccess(null);
      setError(`Invalid JSON: ${err instanceof Error ? err.message : "Unknown error"}`);
    }
  };

  const handleCopy = async () => {
    if (!jsonInput) return;
    const request = ++copyRequest.current;
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(jsonInput);
      if (request === copyRequest.current) showSuccess("Copied to clipboard!");
    } catch {
      if (request === copyRequest.current) {
        clearSuccessTimeout();
        setSuccess(null);
        setError("Unable to copy to clipboard. Please copy the text manually.");
      }
    }
  };

  const handleDownload = () => {
    copyRequest.current++;
    try {
      parseInput();
    } catch (err: unknown) {
      clearSuccessTimeout();
      setSuccess(null);
      setError(err instanceof Error && err.message === INPUT_TOO_LONG ? INPUT_TOO_LONG : `Invalid JSON: ${err instanceof Error ? err.message : "Unknown error"}`);
      return;
    }
    clearSuccessTimeout();
    setError(null);
    setSuccess(null);
    let url: string | null = null;
    let a: HTMLAnchorElement | null = null;
    try {
      const blob = new Blob([JSON.stringify(JSON.parse(jsonInput), null, 2)], { type: "application/json;charset=utf-8" });
      url = URL.createObjectURL(blob);
      a = document.createElement("a");
      a.href = url;
      a.download = "formatted.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      a = null;
      const downloadUrl = url;
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
      url = null;
      showSuccess("JSON downloaded successfully!");
    } catch {
      a?.remove();
      if (url) URL.revokeObjectURL(url);
      clearSuccessTimeout();
      setSuccess(null);
      setError(err instanceof Error && err.message.startsWith("Unable to download")
        ? err.message
        : `Invalid JSON: ${err instanceof Error ? err.message : "Unknown error"}`);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-yellow-700 dark:text-yellow-300">
          {t("tools.jsonFormatter.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.jsonFormatter.subtitle")}
        </p>
        <PrivacyBadge localProcessing={true} />
      </div>

      <div className="grid min-w-0 gap-8 mb-16 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="mb-2 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <h2 id="json-input-label" className="text-xl font-bold flex items-center gap-2">
              <Code className="w-5 h-5 text-yellow-700 dark:text-yellow-300" />
              {t("tools.jsonFormatter.jsonInput")}
            </h2>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleFormat}
                className="min-h-11 px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-lg text-sm font-medium hover:bg-yellow-200 transition-colors flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900"
              >
                <Maximize2 className="w-3 h-3" /> {t("tools.jsonFormatter.format")}
              </button>
              <button
                type="button"
                onClick={handleMinify}
                className="min-h-11 px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900"
              >
                <Minimize2 className="w-3 h-3" /> {t("tools.jsonFormatter.minify")}
              </button>
            </div>
          </div>
          <textarea
            aria-labelledby="json-input-label"
            aria-invalid={!!error}
            aria-describedby={error ? "json-formatter-error" : undefined}
            value={jsonInput}
            maxLength={MAX_JSON_INPUT_LENGTH}
            onChange={(e) => {
              copyRequest.current++;
              setJsonInput(e.target.value);
              clearSuccessTimeout();
              setError(null);
              setSuccess(null);
            }}
            placeholder={t("tools.jsonFormatter.pastePlaceholder")}
            className="min-h-11 min-w-0 w-full h-[400px] p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 transition-all shadow-inner"
          />
          <div className="flex flex-wrap gap-4">
            <button 
              type="button"
              onClick={handleValidate}
              className="min-h-11 min-w-0 flex-1 bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-3 px-6 rounded-full transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900"
            >
              <Braces className="w-5 h-5" /> {t("tools.jsonFormatter.validate")}
            </button>
            <button 
              type="button"
              onClick={handleCopy}
              disabled={!jsonInput}
              className="min-h-11 px-6 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900"
            >
              <Copy className="w-5 h-5" /> {t("tools.jsonFormatter.copy")}
            </button>
            <button 
              type="button"
              onClick={handleDownload}
              disabled={!jsonInput}
              className="min-h-11 px-6 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900"
            >
              <Download className="w-5 h-5" /> {t("tools.jsonFormatter.download")}
            </button>
          </div>
          {error && (
            <div id="json-formatter-error" role="alert" className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-2xl flex items-center gap-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          )}
          {success && (
            <div role="status" aria-live="polite" className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 rounded-2xl flex items-center gap-2">
              <Check className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm">{success}</p>
            </div>
          )}
        </div>
        <div className="flex flex-col">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <FileJson className="w-5 h-5 text-yellow-700 dark:text-yellow-300" />
            Upload JSON File
          </h2>
          <FileUpload 
            onProcess={handleProcess}
            acceptedTypes=".json,application/json" 
            label={t("tools.jsonFormatter.uploadLabel")}
            multiple={false}
            maxSizeMB={5}
          />
          <div className="mt-8 p-6 bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-100 dark:border-yellow-900/30 rounded-3xl">
            <h3 className="font-bold text-yellow-800 dark:text-yellow-400 mb-2 flex items-center gap-2">
              <Info className="w-4 h-4" /> {t("tools.jsonFormatter.whyFormatTitle")}
            </h3>
            <p className="text-sm text-yellow-700 dark:text-yellow-500 leading-relaxed">
              {t("tools.jsonFormatter.whyFormatDesc")}
            </p>
          </div>
        </div>
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.jsonFormatter.whyTitle")}</h2>
        <p>
          {t("tools.jsonFormatter.intro.p1")}
        </p>
        <p>
          {t("tools.jsonFormatter.intro.p2")}
        </p>

        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 my-8 rounded-r-xl">
          <p className="text-sm text-yellow-800 dark:text-yellow-200 m-0">
            <strong>Deep Dive:</strong> {t("tools.jsonFormatter.deepDive")}
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 text-yellow-600 dark:text-yellow-300">{t("tools.jsonFormatter.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.jsonFormatter.howTo.step1") }} />
            </div>
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.jsonFormatter.howTo.step2") }} />
            </div>
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.jsonFormatter.howTo.step3") }} />
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.jsonFormatter.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-yellow-600 dark:text-yellow-300">
              <Braces className="w-5 h-5" /> <span>{t("tools.jsonFormatter.features.item1Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.jsonFormatter.features.item1Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-yellow-600 dark:text-yellow-300">
              <Maximize2 className="w-5 h-5" /> <span>{t("tools.jsonFormatter.features.item2Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.jsonFormatter.features.item2Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-yellow-600 dark:text-yellow-300">
              <Minimize2 className="w-5 h-5" /> <span>{t("tools.jsonFormatter.features.item3Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.jsonFormatter.features.item3Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-yellow-600 dark:text-yellow-300">
              <ShieldCheck className="w-5 h-5" /> <span>{t("tools.jsonFormatter.features.item4Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.jsonFormatter.features.item4Desc")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.jsonFormatter.integrityTitle")}</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li dangerouslySetInnerHTML={{ __html: t("tools.jsonFormatter.integrityItems.0") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.jsonFormatter.integrityItems.1") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.jsonFormatter.integrityItems.2") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.jsonFormatter.integrityItems.3") }} />
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.jsonFormatter.privacy.title")}</h3>
        <p>
          {t("tools.jsonFormatter.privacy.desc")}
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-yellow-600 dark:text-yellow-300" />
          {t("tools.jsonFormatter.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.jsonFormatter.faq.q1")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.jsonFormatter.faq.a1")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.jsonFormatter.faq.q2")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.jsonFormatter.faq.a2")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.jsonFormatter.faq.q3")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.jsonFormatter.faq.a3")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.jsonFormatter.faq.q4")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.jsonFormatter.faq.a4")}</p>
          </div>
        </div>

        <RelatedTools currentPath="/json-formatter" />

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}

