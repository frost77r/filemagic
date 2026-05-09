"use client";

import { useI18n } from "@/lib/i18n/context";
import FileUpload from "@/components/FileUpload";
import { Scissors, CheckCircle2, ShieldCheck, Zap, HelpCircle, ImageIcon, FileStack } from "lucide-react";
import Link from "next/link";
import { PDFDocument } from "pdf-lib";

export default function PdfSplit() {
  const { t } = useI18n();

  const handleProcess = async (files: File[]) => {
    const file = files[0];
    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);

    // Extract first page as MVP for this tool
    const newPdf = await PDFDocument.create();
    const [firstPage] = await newPdf.copyPages(pdfDoc, [0]);
    newPdf.addPage(firstPage);

    const pdfBytes = await newPdf.save();
    const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
    return { blob, fileName: `first_page_${file.name}` };
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
          {t("tools.pdfSplit.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.pdfSplit.subtitle")}
        </p>
      </div>

      <div className="mb-16">
        <FileUpload
          onProcess={handleProcess}
          acceptedTypes="application/pdf"
          label={t("tools.pdfSplit.uploadLabel")}
          maxSizeMB={20}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.pdfSplit.whyTitle")}</h2>
        <p>
          {t("tools.pdfSplit.intro.p1")}
        </p>
        <p>
          {t("tools.pdfSplit.intro.p2")}
        </p>

        <h3 className="text-2xl font-bold mt-10 mb-4">{t("tools.pdfSplit.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfSplit.howTo.step1") }} />
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfSplit.howTo.step2") }} />
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfSplit.howTo.step3") }} />
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfSplit.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
              <CheckCircle2 className="w-5 h-5" /> <span>{t("tools.pdfSplit.features.item1Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfSplit.features.item1Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
              <Zap className="w-5 h-5" /> <span>{t("tools.pdfSplit.features.item2Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfSplit.features.item2Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
              <ShieldCheck className="w-5 h-5" /> <span>{t("tools.pdfSplit.features.item3Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfSplit.features.item3Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
              <Scissors className="w-5 h-5" /> <span>{t("tools.pdfSplit.features.item4Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfSplit.features.item4Desc")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfSplit.privacy.title")}</h3>
        <p>
          {t("tools.pdfSplit.privacy.desc")}
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfSplit.useCases.title")}</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfSplit.useCases.item1") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfSplit.useCases.item2") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfSplit.useCases.item3") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfSplit.useCases.item4") }} />
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-red-600" />
          {t("tools.pdfSplit.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfSplit.faq.q1")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfSplit.faq.a1")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfSplit.faq.q2")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfSplit.faq.a2")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfSplit.faq.q3")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfSplit.faq.a3")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfSplit.faq.q4")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfSplit.faq.a4")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfSplit.faq.q5")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfSplit.faq.a5")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">{t("tools.pdfSplit.exploreMore")}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose max-w-2xl">
          <Link href="/jpg-to-pdf" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors">
            <ImageIcon className="w-6 h-6 text-purple-500" />
            <span className="font-medium">{t("tools.pdfSplit.exploreJpgToPdf")}</span>
          </Link>
          <Link href="/pdf-merge" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors">
            <FileStack className="w-6 h-6 text-orange-500" />
            <span className="font-medium">{t("tools.pdfSplit.explorePdfMerge")}</span>
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
