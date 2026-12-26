"use client";

import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
import { useState } from "react";
import FileUpload from "@/components/FileUpload";
import { Trash2, CheckCircle2, ShieldCheck, Zap, HelpCircle, FileStack, Scissors, RotateCw, ImageIcon, Images } from "lucide-react";
import Link from "next/link";

export default function PdfRemovePages() {
  const { t } = useI18n();
  const [pagesToRemove, setPagesToRemove] = useState<string>("");

  const parsePageRange = (input: string, maxPages: number): Set<number> => {
    const pages = new Set<number>();
    const parts = input.split(",");
    if (input.length > 200_000 || parts.length > 5_000) {
      throw new Error("Page selection is too long. Select up to 5,000 pages at a time.");
    }
    let expandedPages = 0;

    for (const rawPart of parts) {
      const part = rawPart.trim();
      const rangeMatch = /^(\d+)-(\d+)$/.exec(part);
      const pageMatch = /^(\d+)$/.exec(part);
      if (!rangeMatch && !pageMatch) {
        throw new Error("Use positive page numbers or ascending ranges separated by commas (e.g., 1, 3, 5-7).");
      }

      const start = Number(rangeMatch?.[1] ?? pageMatch?.[1]);
      const end = Number(rangeMatch?.[2] ?? pageMatch?.[1]);
      if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 1 || end < start || end > maxPages) {
        throw new Error(`Page numbers must be between 1 and ${maxPages}, and ranges must ascend.`);
      }
      expandedPages += end - start + 1;
      if (expandedPages > 5000) {
        throw new Error("Removing pages is limited to 5,000 selected pages at a time to keep browser memory usage manageable.");
      }
      for (let page = start; page <= end; page++) pages.add(page);
    }

    return pages;
  };

  const handleProcess = async (files: File[]) => {
    if (!pagesToRemove) {
      throw new Error("Please specify which pages to remove (e.g., 1, 3, 5-7).");
    }

    const file = files[0];
    const arrayBuffer = await file.arrayBuffer();
    const { PDFDocument } = await import("pdf-lib");
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    const totalPages = pdfDoc.getPageCount();
    if (totalPages === 0) {
      throw new Error("The selected PDF has no pages to remove.");
    }

    const toRemove = parsePageRange(pagesToRemove, totalPages);

    if (toRemove.size === 0) {
      throw new Error("Invalid page range or pages exceed document length.");
    }

    if (toRemove.size >= totalPages) {
      throw new Error("You cannot remove all pages from a PDF.");
    }

    const newPdf = await PDFDocument.create();
    const indicesToKeep = [];
    for (let i = 0; i < totalPages; i++) {
      if (!toRemove.has(i + 1)) {
        indicesToKeep.push(i);
      }
    }

    const copiedPages = await newPdf.copyPages(pdfDoc, indicesToKeep);
    copiedPages.forEach((page) => newPdf.addPage(page));

    const pdfBytes = await newPdf.save();
    const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
    return { blob, fileName: `edited_${file.name}` };
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-red-700 dark:text-red-300">
          {t("tools.pdfRemovePages.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.pdfRemovePages.subtitle")}
        </p>
        <PrivacyBadge localProcessing={true} />
      </div>

      <div className="max-w-2xl mx-auto mb-8">
        <label htmlFor="pages" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t("tools.pdfRemovePages.pagesInputLabel")}
        </label>
        <input
          type="text"
          id="pages"
          value={pagesToRemove}
          onChange={(e) => setPagesToRemove(e.target.value)}
          placeholder={t("tools.pdfRemovePages.pagesInputPlaceholder")}
          className="min-h-11 w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus-visible:ring-2 focus-visible:ring-red-500 dark:focus-visible:ring-red-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 focus-visible:border-red-500 focus-visible:outline-none transition-all"
        />
      </div>

      <div className="mb-16">
        <FileUpload
          onProcess={handleProcess}
          acceptedTypes="application/pdf"
          label={t("tools.pdfRemovePages.uploadLabel")}
          multiple={false}
          maxSizeMB={20}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.pdfRemovePages.whyTitle")}</h2>
        <p>
          {t("tools.pdfRemovePages.intro.p1")}
        </p>
        <p>
          {t("tools.pdfRemovePages.intro.p2")}
        </p>
        <p>
          {t("tools.pdfRemovePages.intro.p3")}
        </p>

        <h3 className="text-2xl font-bold mt-10 mb-4">{t("tools.pdfRemovePages.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfRemovePages.howTo.step1") }} />
            </div>
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfRemovePages.howTo.step2") }} />
            </div>
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfRemovePages.howTo.step3") }} />
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfRemovePages.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600 dark:text-red-300">
              <CheckCircle2 className="w-5 h-5" /> <span>{t("tools.pdfRemovePages.features.item1Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfRemovePages.features.item1Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600 dark:text-red-300">
              <Zap className="w-5 h-5" /> <span>{t("tools.pdfRemovePages.features.item2Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfRemovePages.features.item2Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600 dark:text-red-300">
              <ShieldCheck className="w-5 h-5" /> <span>{t("tools.pdfRemovePages.features.item3Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfRemovePages.features.item3Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600 dark:text-red-300">
              <Trash2 className="w-5 h-5" /> <span>{t("tools.pdfRemovePages.features.item4Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfRemovePages.features.item4Desc")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfRemovePages.privacy.title")}</h3>
        <p>
          {t("tools.pdfRemovePages.privacy.desc")}
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfRemovePages.useCases.title")}</h3>
        <p>
          {t("tools.pdfRemovePages.useCases.intro")}
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfRemovePages.useCases.item1") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfRemovePages.useCases.item2") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfRemovePages.useCases.item3") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfRemovePages.useCases.item4") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfRemovePages.useCases.item5") }} />
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-red-600 dark:text-red-300" />
          {t("tools.pdfRemovePages.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfRemovePages.faq.q1")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfRemovePages.faq.a1")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfRemovePages.faq.q2")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfRemovePages.faq.a2")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfRemovePages.faq.q3")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfRemovePages.faq.a3")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfRemovePages.faq.q4")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfRemovePages.faq.a4")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfRemovePages.faq.q5")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfRemovePages.faq.a5")}</p>
          </div>
        </div>

        <RelatedTools currentPath="/pdf-remove-pages" />

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
