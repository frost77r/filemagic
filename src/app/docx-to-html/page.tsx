"use client";

import { useRef, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import FileUpload from "@/components/FileUpload";
import { FileText, ShieldCheck, Zap, HelpCircle, FileStack, Scissors, Download, Code, Globe, Info, AlertTriangle, FileSpreadsheet, Table, FileJson } from "lucide-react";
import Link from "next/link";

function sanitizeHtml(html: string): string {
  const document = new DOMParser().parseFromString(html, "text/html");
  document.querySelectorAll("script, iframe, object, embed, form, meta, link, style").forEach((element) => element.remove());
  document.querySelectorAll("*").forEach((element) => {
    [...element.attributes].forEach((attribute) => {
      const name = attribute.name.toLowerCase();
      const value = attribute.value.trim().toLowerCase();
      if (name.startsWith("on") || name === "style" || name === "srcset" || name === "poster" || name === "action" || name === "formaction" || name === "xlink:href") {
        element.removeAttribute(attribute.name);
      } else if (name === "href") {
        const safeLink = element.tagName.toLowerCase() === "a" && (
          value.startsWith("#") || value.startsWith("https://") || value.startsWith("http://") ||
          value.startsWith("mailto:") || value.startsWith("tel:")
        );
        if (!safeLink) element.removeAttribute(attribute.name);
      } else if (name === "src") {
        const safeImage = element.tagName.toLowerCase() === "img" &&
          /^data:image\/(?:png|jpeg|gif|webp);base64,/i.test(attribute.value);
        if (!safeImage) element.removeAttribute(attribute.name);
      }
    });
  });
  return document.body.innerHTML;
}

export default function DocxToHtml() {
  const { t } = useI18n();
  const [htmlContent, setHtmlContent] = useState<string>("");
  const conversionId = useRef(0);

  const handleProcess = async (files: File[]) => {
    const file = files[0];
    const requestId = ++conversionId.current;

    try {
      if (!file) throw new Error("Please select a DOCX file.");
      const arrayBuffer = await file.arrayBuffer();
      const mammoth = (await import("mammoth")).default;
      const result = await mammoth.convertToHtml({ arrayBuffer });
      if (requestId !== conversionId.current) {
        throw new Error("A newer file was selected. Please process it again.");
      }
      const sanitizedHtml = sanitizeHtml(result.value);
      setHtmlContent(sanitizedHtml);

      const blob = new Blob([sanitizedHtml], { type: "text/html;charset=utf-8" });
      return {
        blob,
        fileName: `${file.name.replace(/\.docx$/i, "") || file.name}.html`,
      };
    } catch (error) {
      if (requestId === conversionId.current) setHtmlContent("");
      console.error("Conversion error:", error);
      throw new Error("Failed to convert DOCX to HTML. Please ensure it is a valid Word document.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-red-700 dark:text-red-300">
          {t("tools.docxToHtml.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.docxToHtml.subtitle")}
        </p>
      </div>

      <div className="mb-16">
        <FileUpload 
          onProcess={handleProcess}
          onFileSelect={() => { conversionId.current += 1; setHtmlContent(""); }}
          acceptedTypes=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" 
          label={t("tools.docxToHtml.uploadLabel")}
          multiple={false}
          maxSizeMB={10}
        >
          {htmlContent && (
            <div className="mt-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden shadow-lg">
              <div className="min-w-0 bg-gray-50 dark:bg-gray-800 px-4 sm:px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-2 font-semibold">
                  <Code className="w-5 h-5 text-red-500 shrink-0" />
                  <span>{t("tools.docxToHtml.htmlPreview")}</span>
                </div>
                <div className="self-start sm:self-auto flex items-center gap-2 text-xs text-yellow-700 dark:text-yellow-200 bg-yellow-50 dark:bg-yellow-900/20 px-3 py-1.5 rounded-full border border-yellow-200 dark:border-yellow-800">
                  <AlertTriangle className="w-3 h-3 shrink-0" />
                  <span className="max-w-full break-words">{t("tools.docxToHtml.formattingNote")}</span>
                </div>
              </div>
              <div
                tabIndex={0}
                role="region"
                aria-label="HTML preview content"
                className="min-w-0 p-4 sm:p-8 max-h-[500px] overflow-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-inset prose dark:prose-invert max-w-none"
              >
                <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
              </div>
            </div>
          )}
        </FileUpload>
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.docxToHtml.whyTitle")}</h2>
        <p>
          {t("tools.docxToHtml.intro.p1")}
        </p>
        <p>
          {t("tools.docxToHtml.intro.p2")}
        </p>

        <div className="p-4 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 my-8 rounded-r-xl">
          <p className="text-sm text-red-800 dark:text-red-200 m-0">
            <strong>Important Note:</strong> {t("tools.docxToHtml.importantNote")}
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 text-red-600 dark:text-red-300">{t("tools.docxToHtml.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="min-w-0 flex-1 text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.docxToHtml.howTo.step1") }} />
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="min-w-0 flex-1 text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.docxToHtml.howTo.step2") }} />
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="min-w-0 flex-1 text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.docxToHtml.howTo.step3") }} />
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.docxToHtml.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600 dark:text-red-300">
              <Code className="w-5 h-5" /> <span>{t("tools.docxToHtml.features.item1Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.docxToHtml.features.item1Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600 dark:text-red-300">
              <Globe className="w-5 h-5" /> <span>{t("tools.docxToHtml.features.item2Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.docxToHtml.features.item2Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600 dark:text-red-300">
              <ShieldCheck className="w-5 h-5" /> <span>{t("tools.docxToHtml.features.item3Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.docxToHtml.features.item3Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600 dark:text-red-300">
              <Info className="w-5 h-5" /> <span>{t("tools.docxToHtml.features.item4Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.docxToHtml.features.item4Desc")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.docxToHtml.whyCleanHtmlTitle")}</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li dangerouslySetInnerHTML={{ __html: t("tools.docxToHtml.whyCleanHtmlItems.0") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.docxToHtml.whyCleanHtmlItems.1") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.docxToHtml.whyCleanHtmlItems.2") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.docxToHtml.whyCleanHtmlItems.3") }} />
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.docxToHtml.privacy.title")}</h3>
        <p>
          {t("tools.docxToHtml.privacy.desc")}
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-red-600 dark:text-red-300" />
          {t("tools.docxToHtml.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.docxToHtml.faq.q1")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.docxToHtml.faq.a1")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.docxToHtml.faq.q2")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.docxToHtml.faq.a2")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.docxToHtml.faq.q3")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.docxToHtml.faq.a3")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.docxToHtml.faq.q4")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.docxToHtml.faq.a4")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">{t("tools.docxToHtml.exploreMore")}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
          <Link href="/pdf-merge" className="min-w-0 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <FileStack className="w-6 h-6 text-orange-500" />
            <span className="font-medium">{t("footer.mergePdf")}</span>
          </Link>
          <Link href="/pdf-split" className="min-w-0 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <Scissors className="w-6 h-6 text-red-500" />
            <span className="font-medium">{t("footer.splitPdf")}</span>
          </Link>
          <Link href="/csv-to-excel" className="min-w-0 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <FileSpreadsheet className="w-6 h-6 text-green-500" />
            <span className="font-medium">{t("footer.csvToExcel")}</span>
          </Link>
          <Link href="/excel-to-csv" className="min-w-0 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <Table className="w-6 h-6 text-green-600 dark:text-green-300" />
            <span className="font-medium">{t("footer.excelToCsv")}</span>
          </Link>
          <Link href="/json-formatter" className="min-w-0 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <FileJson className="w-6 h-6 text-yellow-500" />
            <span className="font-medium">{t("footer.jsonFormatter")}</span>
          </Link>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}

