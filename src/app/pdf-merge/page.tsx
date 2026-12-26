"use client";

import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
import FileUpload from "@/components/FileUpload";
import { FileStack, CheckCircle2, ShieldCheck, Zap, HelpCircle, ImageIcon, Scissors, Trash2, RotateCw, Images } from "lucide-react";
import Link from "next/link";

export default function PdfMerge() {
  const { t } = useI18n();

  const handleProcess = async (files: File[]) => {
    const { PDFDocument } = await import("pdf-lib");
    const mergedPdf = await PDFDocument.create();
    const maxPages = 500;

    for (const file of files) {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await PDFDocument.load(arrayBuffer);
      const pageIndices = pdf.getPageIndices();
      if (pageIndices.length === 0) {
        throw new Error(`The selected PDF "${file.name}" has no pages to merge.`);
      }
      if (mergedPdf.getPageCount() + pageIndices.length > maxPages) {
        throw new Error(`The selected PDFs exceed the ${maxPages}-page merge limit.`);
      }
      const copiedPages = await mergedPdf.copyPages(pdf, pageIndices);
      copiedPages.forEach((page) => mergedPdf.addPage(page));
    }

    if (mergedPdf.getPageCount() === 0) {
      throw new Error("Select at least one PDF with pages to merge.");
    }

    const pdfBytes = await mergedPdf.save();
    const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
    return { blob, fileName: "merged.pdf" };
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-orange-700 dark:text-orange-300">
          {t("tools.pdfMerge.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.pdfMerge.subtitle")}
        </p>
        <PrivacyBadge localProcessing={true} />
      </div>

      <div className="mb-16">
        <FileUpload
          onProcess={handleProcess}
          acceptedTypes="application/pdf"
          label={t("tools.pdfMerge.uploadLabel")}
          multiple={true}
          maxSizeMB={20}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.pdfMerge.whyTitle")}</h2>
        <p>
          {t("tools.pdfMerge.intro.p1")}
        </p>
        <p>
          {t("tools.pdfMerge.intro.p2")}
        </p>

        <h3 className="text-2xl font-bold mt-10 mb-4">{t("tools.pdfMerge.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="min-w-0 flex-1 text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfMerge.howTo.step1") }} />
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="min-w-0 flex-1 text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfMerge.howTo.step2") }} />
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="min-w-0 flex-1 text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfMerge.howTo.step3") }} />
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfMerge.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-orange-600 dark:text-orange-300">
              <CheckCircle2 className="w-5 h-5" /> <span>{t("tools.pdfMerge.features.item1Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfMerge.features.item1Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-orange-600 dark:text-orange-300">
              <Zap className="w-5 h-5" /> <span>{t("tools.pdfMerge.features.item2Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfMerge.features.item2Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-orange-600 dark:text-orange-300">
              <ShieldCheck className="w-5 h-5" /> <span>{t("tools.pdfMerge.features.item3Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfMerge.features.item3Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-orange-600 dark:text-orange-300">
              <FileStack className="w-5 h-5" /> <span>{t("tools.pdfMerge.features.item4Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfMerge.features.item4Desc")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfMerge.privacy.title")}</h3>
        <p>
          {t("tools.pdfMerge.privacy.desc")}
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfMerge.useCases.title")}</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfMerge.useCases.item1") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfMerge.useCases.item2") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfMerge.useCases.item3") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfMerge.useCases.item4") }} />
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-orange-600 dark:text-orange-300" />
          {t("tools.pdfMerge.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfMerge.faq.q1")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfMerge.faq.a1")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfMerge.faq.q2")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfMerge.faq.a2")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfMerge.faq.q3")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfMerge.faq.a3")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfMerge.faq.q4")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfMerge.faq.a4")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfMerge.faq.q5")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfMerge.faq.a5")}</p>
          </div>
        </div>

        <RelatedTools currentPath="/pdf-merge" />

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
