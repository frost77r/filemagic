"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import FileUpload from "@/components/FileUpload";
import { FileJson, Code, ShieldCheck, Zap, HelpCircle, FileStack, Download, Globe, Info, Braces, Check, Copy, AlertCircle, Maximize2, Minimize2, Binary, Palette, FileSpreadsheet } from "lucide-react";
import Link from "next/link";

export default function JsonFormatter() {
  const { t } = useI18n();
  const [jsonInput, setJsonInput] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleProcess = async (files: File[]) => {
    const file = files[0];
    const text = await file.text();
    setJsonInput(text);
    
    try {
      const parsed = JSON.parse(text);
      const formatted = JSON.stringify(parsed, null, 2);
      const blob = new Blob([formatted], { type: "application/json" });
      return {
        blob,
        fileName: file.name.endsWith('.json') ? file.name : `${file.name}.json`,
      };
    } catch (err) {
      setError("Invalid JSON file content.");
      throw new Error("Invalid JSON file content.");
    }
  };

  const handleFormat = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      setJsonInput(JSON.stringify(parsed, null, 2));
      setError(null);
      setSuccess("JSON formatted successfully!");
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(`Invalid JSON: ${err.message}`);
    }
  };

  const handleMinify = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      setJsonInput(JSON.stringify(parsed));
      setError(null);
      setSuccess("JSON minified successfully!");
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(`Invalid JSON: ${err.message}`);
    }
  };

  const handleValidate = () => {
    try {
      JSON.parse(jsonInput);
      setError(null);
      setSuccess("JSON is valid!");
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(`Invalid JSON: ${err.message}`);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonInput);
    setSuccess("Copied to clipboard!");
    setTimeout(() => setSuccess(null), 3000);
  };

  const handleDownload = () => {
    const blob = new Blob([jsonInput], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "formatted.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-yellow-600 to-yellow-400 bg-clip-text text-transparent">
          {t("tools.jsonFormatter.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.jsonFormatter.subtitle")}
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-16">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Code className="w-5 h-5 text-yellow-500" />
              {t("tools.jsonFormatter.jsonInput")}
            </h2>
            <div className="flex gap-2">
              <button 
                onClick={handleFormat}
                className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-lg text-sm font-medium hover:bg-yellow-200 transition-colors flex items-center gap-1"
              >
                <Maximize2 className="w-3 h-3" /> {t("tools.jsonFormatter.format")}
              </button>
              <button 
                onClick={handleMinify}
                className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors flex items-center gap-1"
              >
                <Minimize2 className="w-3 h-3" /> {t("tools.jsonFormatter.minify")}
              </button>
            </div>
          </div>
          <textarea
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            placeholder={t("tools.jsonFormatter.pastePlaceholder")}
            className="w-full h-[400px] p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 font-mono text-sm focus:ring-2 focus:ring-yellow-500 outline-none transition-all shadow-inner"
          />
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={handleValidate}
              className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-3 px-6 rounded-full transition-colors flex items-center justify-center gap-2"
            >
              <Braces className="w-5 h-5" /> {t("tools.jsonFormatter.validate")}
            </button>
            <button 
              onClick={handleCopy}
              disabled={!jsonInput}
              className="px-6 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Copy className="w-5 h-5" /> {t("tools.jsonFormatter.copy")}
            </button>
            <button 
              onClick={handleDownload}
              disabled={!jsonInput}
              className="px-6 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Download className="w-5 h-5" /> {t("tools.jsonFormatter.download")}
            </button>
          </div>
          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-2xl flex items-center gap-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          )}
          {success && (
            <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 rounded-2xl flex items-center gap-2">
              <Check className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm">{success}</p>
            </div>
          )}
        </div>
        <div className="flex flex-col">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <FileJson className="w-5 h-5 text-yellow-500" />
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

        <h3 className="text-2xl font-bold mt-10 mb-4 text-yellow-600">{t("tools.jsonFormatter.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.jsonFormatter.howTo.step1") }} />
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.jsonFormatter.howTo.step2") }} />
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.jsonFormatter.howTo.step3") }} />
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.jsonFormatter.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-yellow-600">
              <Braces className="w-5 h-5" /> <span>{t("tools.jsonFormatter.features.item1Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.jsonFormatter.features.item1Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-yellow-600">
              <Maximize2 className="w-5 h-5" /> <span>{t("tools.jsonFormatter.features.item2Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.jsonFormatter.features.item2Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-yellow-600">
              <Minimize2 className="w-5 h-5" /> <span>{t("tools.jsonFormatter.features.item3Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.jsonFormatter.features.item3Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-yellow-600">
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
          <HelpCircle className="w-7 h-7 text-yellow-600" />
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

        <h3 className="text-2xl font-bold mt-16 mb-6">{t("tools.jsonFormatter.exploreMore")}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
          <Link href="/word-counter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-yellow-400 transition-colors">
            <FileStack className="w-6 h-6 text-blue-500" />
            <span className="font-medium">{t("footer.wordCounter")}</span>
          </Link>
          <Link href="/excel-to-csv" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-yellow-400 transition-colors">
            <Globe className="w-6 h-6 text-green-500" />
            <span className="font-medium">{t("footer.excelToCsv")}</span>
          </Link>
          <Link href="/base64-converter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-yellow-400 transition-colors">
            <Binary className="w-6 h-6 text-emerald-500" />
            <span className="font-medium">{t("footer.base64Converter")}</span>
          </Link>
          <Link href="/color-converter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-yellow-400 transition-colors">
            <Palette className="w-6 h-6 text-pink-500" />
            <span className="font-medium">{t("footer.colorConverter")}</span>
          </Link>
          <Link href="/csv-to-excel" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-yellow-400 transition-colors">
            <FileSpreadsheet className="w-6 h-6 text-green-500" />
            <span className="font-medium">{t("footer.csvToExcel")}</span>
          </Link>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}

