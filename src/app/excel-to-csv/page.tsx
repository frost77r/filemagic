"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import FileUpload from "@/components/FileUpload";
import { Table, FileSpreadsheet, ShieldCheck, Zap, HelpCircle, FileStack, FileJson, Download, Globe, Info, AlertTriangle, FileText, Binary } from "lucide-react";
import Link from "next/link";
import * as XLSX from "xlsx";

export default function ExcelToCsv() {
  const { t } = useI18n();
  const [sheetNames, setSheetNames] = useState<string[]>([]);
  const [selectedSheet, setSelectedSheet] = useState<string>("");

  const handleFileSelect = async (files: File[]) => {
    if (files.length === 0) {
      setSheetNames([]);
      setSelectedSheet("");
      return;
    }
    
    try {
      const file = files[0];
      const arrayBuffer = await file.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: "array" });
      
      if (workbook.SheetNames.length === 0) {
        throw new Error("No sheets found in this Excel file.");
      }
      
      setSheetNames(workbook.SheetNames);
      setSelectedSheet(workbook.SheetNames[0]);
    } catch (error) {
      console.error("Error reading Excel sheets", error);
      setSheetNames([]);
      setSelectedSheet("");
    }
  };

  const handleProcess = async (files: File[]) => {
    const file = files[0];
    const arrayBuffer = await file.arrayBuffer();
    
    try {
      const workbook = XLSX.read(arrayBuffer, { type: "array" });
      
      if (workbook.SheetNames.length === 0) {
        throw new Error("No sheets found in this Excel file.");
      }

      const sheetToProcess = selectedSheet || workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetToProcess];
      
      if (!worksheet) {
        throw new Error(`Sheet ${sheetToProcess} not found.`);
      }

      const csvContent = XLSX.utils.sheet_to_csv(worksheet);
      
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const originalName = file.name.split('.').slice(0, -1).join('.');
      
      return {
        blob,
        fileName: `${originalName}_${sheetToProcess}.csv`,
      };
    } catch (error: any) {
      console.error("Conversion error:", error);
      throw new Error(error.message || "Failed to convert Excel to CSV. Please ensure it is a valid XLSX or XLS file.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-green-600 to-green-400 bg-clip-text text-transparent">
          {t("tools.excelToCsv.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.excelToCsv.subtitle")}
        </p>
      </div>

      <div className="mb-16">
        {sheetNames.length > 0 && (
          <div className="max-w-2xl mx-auto mb-8 bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm transition-all">
            <h3 className="text-xl font-bold mb-4">Select Sheet</h3>
            <div className="text-left">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Choose a sheet to convert to CSV:
              </label>
              <select
                value={selectedSheet}
                onChange={(e) => setSelectedSheet(e.target.value)}
                className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-gray-900 dark:text-white cursor-pointer"
              >
                {sheetNames.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        <FileUpload 
          onProcess={handleProcess}
          onFileSelect={handleFileSelect}
          acceptedTypes=".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel" 
          label={t("tools.excelToCsv.uploadLabel")}
          multiple={false}
          maxSizeMB={20}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.excelToCsv.whyTitle")}</h2>
        <p>
          {t("tools.excelToCsv.intro.p1")}
        </p>
        <p>
          {t("tools.excelToCsv.intro.p2")}
        </p>

        <div className="p-4 bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 my-8 rounded-r-xl">
          <p className="text-sm text-green-800 dark:text-green-200 m-0">
            <strong>Pro Tip:</strong> {t("tools.excelToCsv.proTip")}
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 text-green-600">{t("tools.excelToCsv.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.excelToCsv.howTo.step1") }} />
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.excelToCsv.howTo.step2") }} />
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.excelToCsv.howTo.step3") }} />
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.excelToCsv.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <Table className="w-5 h-5" /> <span>{t("tools.excelToCsv.features.item1Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.excelToCsv.features.item1Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <Zap className="w-5 h-5" /> <span>{t("tools.excelToCsv.features.item2Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.excelToCsv.features.item2Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <ShieldCheck className="w-5 h-5" /> <span>{t("tools.excelToCsv.features.item3Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.excelToCsv.features.item3Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <Globe className="w-5 h-5" /> <span>{t("tools.excelToCsv.features.item4Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.excelToCsv.features.item4Desc")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.excelToCsv.whyCsvTitle")}</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li dangerouslySetInnerHTML={{ __html: t("tools.excelToCsv.whyCsvItems.0") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.excelToCsv.whyCsvItems.1") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.excelToCsv.whyCsvItems.2") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.excelToCsv.whyCsvItems.3") }} />
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.excelToCsv.privacy.title")}</h3>
        <p>
          {t("tools.excelToCsv.privacy.desc")}
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-green-600" />
          {t("tools.excelToCsv.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.excelToCsv.faq.q1")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.excelToCsv.faq.a1")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.excelToCsv.faq.q2")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.excelToCsv.faq.a2")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.excelToCsv.faq.q3")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.excelToCsv.faq.a3")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.excelToCsv.faq.q4")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.excelToCsv.faq.a4")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">{t("tools.excelToCsv.exploreMore")}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
          <Link href="/csv-to-excel" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors">
            <FileSpreadsheet className="w-6 h-6 text-green-500" />
            <span className="font-medium">{t("footer.csvToExcel")}</span>
          </Link>
          <Link href="/json-formatter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors">
            <FileJson className="w-6 h-6 text-yellow-500" />
            <span className="font-medium">{t("footer.jsonFormatter")}</span>
          </Link>
          <Link href="/docx-to-html" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors">
            <FileText className="w-6 h-6 text-red-500" />
            <span className="font-medium">{t("footer.docxToHtml")}</span>
          </Link>
          <Link href="/word-counter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors">
            <FileText className="w-6 h-6 text-blue-500" />
            <span className="font-medium">{t("footer.wordCounter")}</span>
          </Link>
          <Link href="/base64-converter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors">
            <Binary className="w-6 h-6 text-emerald-500" />
            <span className="font-medium">{t("footer.base64Converter")}</span>
          </Link>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
