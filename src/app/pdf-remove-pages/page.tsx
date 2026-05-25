"use client";

import { useI18n } from "@/lib/i18n/context";
import { useState } from "react";
import FileUpload from "@/components/FileUpload";
import { Trash2, CheckCircle2, ShieldCheck, Zap, HelpCircle, FileStack, Scissors, RotateCw, ImageIcon, Images } from "lucide-react";
import Link from "next/link";
import { PDFDocument } from "pdf-lib";

export default function PdfRemovePages() {
  const { t } = useI18n();
  const [pagesToRemove, setPagesToRemove] = useState<string>("");

  const parsePageRange = (input: string, maxPages: number): Set<number> => {
    const pages = new Set<number>();
    const parts = input.split(",").map((p) => p.trim());

    parts.forEach((part) => {
      if (part.includes("-")) {
        const [start, end] = part.split("-").map((p) => parseInt(p.trim()));
        if (!isNaN(start) && !isNaN(end)) {
          for (let i = Math.min(start, end); i <= Math.max(start, end); i++) {
            if (i > 0 && i <= maxPages) pages.add(i);
          }
        }
      } else {
        const page = parseInt(part);
        if (!isNaN(page) && page > 0 && page <= maxPages) {
          pages.add(page);
        }
      }
    });

    return pages;
  };

  const handleProcess = async (files: File[]) => {
    if (!pagesToRemove) {
      throw new Error("Please specify which pages to remove (e.g., 1, 3, 5-7).");
    }

    const file = files[0];
    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    const totalPages = pdfDoc.getPageCount();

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
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
          {t("tools.pdfRemovePages.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.pdfRemovePages.subtitle")}
        </p>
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
          className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-red-500 outline-none transition-all"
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
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfRemovePages.howTo.step1") }} />
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfRemovePages.howTo.step2") }} />
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfRemovePages.howTo.step3") }} />
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfRemovePages.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
              <CheckCircle2 className="w-5 h-5" /> <span>{t("tools.pdfRemovePages.features.item1Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfRemovePages.features.item1Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
              <Zap className="w-5 h-5" /> <span>{t("tools.pdfRemovePages.features.item2Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfRemovePages.features.item2Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
              <ShieldCheck className="w-5 h-5" /> <span>{t("tools.pdfRemovePages.features.item3Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfRemovePages.features.item3Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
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
          <HelpCircle className="w-7 h-7 text-red-600" />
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

        <h3 className="text-2xl font-bold mt-16 mb-6">{t("tools.pdfRemovePages.exploreMore")}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
          <Link href="/pdf-merge" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors">
            <FileStack className="w-6 h-6 text-orange-500" />
            <span className="font-medium">{t("footer.mergePdf")}</span>
          </Link>
          <Link href="/pdf-split" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors">
            <Scissors className="w-6 h-6 text-red-500" />
            <span className="font-medium">{t("footer.splitPdf")}</span>
          </Link>
          <Link href="/pdf-rotate" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors">
            <RotateCw className="w-6 h-6 text-green-600" />
            <span className="font-medium">{t("footer.rotatePdf")}</span>
          </Link>
          <Link href="/jpg-to-pdf" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors">
            <ImageIcon className="w-6 h-6 text-purple-500" />
            <span className="font-medium">{t("footer.jpgToPdf")}</span>
          </Link>
          <Link href="/images-to-pdf" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors">
            <Images className="w-6 h-6 text-indigo-500" />
            <span className="font-medium">{t("footer.imagesToPdf")}</span>
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
