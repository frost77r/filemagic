"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
import FileUpload from "@/components/FileUpload";
import { FileSpreadsheet, Table, ShieldCheck, Zap, HelpCircle, FileStack, FileJson, Download, Globe, Info, FileText, Binary } from "lucide-react";
import Link from "next/link";

export default function CsvToExcel() {
  const { t } = useI18n();
  const handleProcess = async (files: File[]) => {
    const file = files[0];
    const text = await file.text();
    
    try {
      const XLSX = await import("xlsx");
      const workbook = XLSX.read(text, { type: "string", raw: true });
      const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
      
      const blob = new Blob([excelBuffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
      const baseName = file.name.toLowerCase().endsWith(".csv") ? file.name.slice(0, -4) || "converted" : file.name;
      return {
        blob,
        fileName: `${baseName}.xlsx`,
      };
    } catch (error) {
      console.error("Conversion error:", error);
      throw new Error("Failed to convert CSV to Excel. Please ensure it is a valid CSV file.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-green-700 dark:text-green-300">
          {t("tools.csvToExcel.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.csvToExcel.subtitle")}
        </p>
        <PrivacyBadge localProcessing={true} />
      </div>

      <div className="mb-16">
        <FileUpload 
          onProcess={handleProcess}
          acceptedTypes=".csv,text/csv" 
          label={t("tools.csvToExcel.uploadLabel")}
          multiple={false}
          maxSizeMB={20}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.csvToExcel.whyTitle")}</h2>
        <p>
          {t("tools.csvToExcel.intro.p1")}
        </p>
        <p>
          {t("tools.csvToExcel.intro.p2")}
        </p>

        <div className="p-4 bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 my-8 rounded-r-xl">
          <p className="text-sm text-green-800 dark:text-green-200 m-0">
            <strong>Why XLSX?</strong> {t("tools.csvToExcel.whyXlsx")}
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 text-green-700 dark:text-green-300">{t("tools.csvToExcel.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            <div className="min-w-0 flex gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.csvToExcel.howTo.step1") }} />
            </div>
            <div className="min-w-0 flex gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.csvToExcel.howTo.step2") }} />
            </div>
            <div className="min-w-0 flex gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.csvToExcel.howTo.step3") }} />
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.csvToExcel.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-700 dark:text-green-300">
              <FileSpreadsheet className="w-5 h-5" /> <span>{t("tools.csvToExcel.features.item1Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.csvToExcel.features.item1Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-700 dark:text-green-300">
              <Table className="w-5 h-5" /> <span>{t("tools.csvToExcel.features.item2Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.csvToExcel.features.item2Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-700 dark:text-green-300">
              <ShieldCheck className="w-5 h-5" /> <span>{t("tools.csvToExcel.features.item3Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.csvToExcel.features.item3Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-700 dark:text-green-300">
              <Zap className="w-5 h-5" /> <span>{t("tools.csvToExcel.features.item4Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.csvToExcel.features.item4Desc")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.csvToExcel.excelVsCsvTitle")}</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li dangerouslySetInnerHTML={{ __html: t("tools.csvToExcel.excelVsCsvItems.0") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.csvToExcel.excelVsCsvItems.1") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.csvToExcel.excelVsCsvItems.2") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.csvToExcel.excelVsCsvItems.3") }} />
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.csvToExcel.privacy.title")}</h3>
        <p>
          {t("tools.csvToExcel.privacy.desc")}
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-green-700 dark:text-green-300" />
          {t("tools.csvToExcel.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.csvToExcel.faq.q1")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.csvToExcel.faq.a1")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.csvToExcel.faq.q2")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.csvToExcel.faq.a2")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.csvToExcel.faq.q3")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.csvToExcel.faq.a3")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.csvToExcel.faq.q4")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.csvToExcel.faq.a4")}</p>
          </div>
        </div>

        <RelatedTools currentPath="/csv-to-excel" />

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
