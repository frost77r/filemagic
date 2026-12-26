"use client";

import { useI18n } from "@/lib/i18n/context";
import FileUpload from "@/components/FileUpload";
import { Scissors, CheckCircle2, ShieldCheck, Zap, HelpCircle, ImageIcon, FileStack, Trash2, RotateCw, Images } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";

type SplitMode = "extract" | "split_all";

export default function PdfSplit() {
  const { t } = useI18n();
  const [mode, setMode] = useState<SplitMode>("extract");
  const [pageRange, setPageRange] = useState("");
  const [totalPages, setTotalPages] = useState<number | null>(null);
  const fileSelectionId = useRef(0);

  const handleFileSelect = async (files: File[]) => {
    const selectionId = ++fileSelectionId.current;
    setTotalPages(null);
    if (files.length === 0) return;
    try {
      const file = files[0];
      const arrayBuffer = await file.arrayBuffer();
      const { PDFDocument } = await import("pdf-lib");
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      if (selectionId === fileSelectionId.current) setTotalPages(pdfDoc.getPageCount());
    } catch (e) {
      console.error("Error reading PDF pages", e);
      if (selectionId === fileSelectionId.current) setTotalPages(null);
    }
  };

  const parsePageRange = (rangeStr: string, maxPages: number): number[] => {
    if (rangeStr.length > 10_000) {
      throw new Error("Page selection is too long. Please use a shorter page range.");
    }
    const parts = rangeStr.split(",");
    if (parts.length > 5_000) {
      throw new Error("Page selection contains too many entries. Select up to 5,000 entries at a time.");
    }
    const pages = new Set<number>();

    for (const part of parts) {
      const trimmed = part.trim();
      const rangeMatch = /^(\d+)-(\d+)$/.exec(trimmed);
      const pageMatch = /^(\d+)$/.exec(trimmed);
      if (!rangeMatch && !pageMatch) {
        throw new Error("Use positive page numbers or ascending ranges separated by commas (e.g., 1,3,5-7).");
      }

      const start = Number(rangeMatch?.[1] ?? pageMatch?.[1]);
      const end = Number(rangeMatch?.[2] ?? pageMatch?.[1]);
      if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 1 || end < start || end > maxPages) {
        throw new Error(`Page numbers must be between 1 and ${maxPages}, and ranges must ascend.`);
      }
      for (let page = start; page <= end; page++) {
        const pageIndex = page - 1;
        if (!pages.has(pageIndex)) {
          if (pages.size >= 500) {
            throw new Error("Extracting is limited to 500 pages at a time to keep browser memory usage manageable.");
          }
          pages.add(pageIndex);
        }
      }
    }

    return Array.from(pages).sort((a, b) => a - b);
  };

  const handleProcess = async (files: File[]) => {
    const file = files[0];
    const arrayBuffer = await file.arrayBuffer();
    const { PDFDocument } = await import("pdf-lib");
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    const maxPages = pdfDoc.getPageCount();
    if (maxPages === 0) {
      throw new Error("This PDF contains no pages to process.");
    }
    if (mode === "split_all" && maxPages > 500) {
      throw new Error("Splitting is limited to 500 pages per PDF to keep browser memory usage manageable. Extract selected pages instead.");
    }

    if (mode === "extract") {
      const pagesToExtract = parsePageRange(pageRange, maxPages);
      if (pagesToExtract.length > 500) {
        throw new Error("Extracting is limited to 500 pages at a time to keep browser memory usage manageable.");
      }
      if (pagesToExtract.length === 0) {
        throw new Error(`Please enter valid page numbers between 1 and ${maxPages}.`);
      }

      const newPdf = await PDFDocument.create();
      const copiedPages = await newPdf.copyPages(pdfDoc, pagesToExtract);
      copiedPages.forEach((page) => newPdf.addPage(page));

      const pdfBytes = await newPdf.save();
      const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
      return { blob, fileName: `extracted_pages_${file.name}` };
    } else {
      // Split every page
      const JSZip = (await import("jszip")).default;
      const zip = new JSZip();
      
      for (let i = 0; i < maxPages; i++) {
        const newPdf = await PDFDocument.create();
        const [copiedPage] = await newPdf.copyPages(pdfDoc, [i]);
        newPdf.addPage(copiedPage);
        const pdfBytes = await newPdf.save();
        
        const nameWithoutExt = file.name.replace(/\.pdf$/i, "");
        zip.file(`${nameWithoutExt}_page_${i + 1}.pdf`, pdfBytes);
      }
      
      const zipBlob = await zip.generateAsync({ type: "blob" });
      return { blob: zipBlob, fileName: `split_pages_${file.name.replace(/\.pdf$/i, "")}.zip` };
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-red-700 dark:text-red-300">
          {t("tools.pdfSplit.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.pdfSplit.subtitle")}
        </p>
      </div>

      <div className="mb-16">
        <div className="max-w-2xl mx-auto mb-8 bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
          <fieldset className="space-y-6">
            <legend className="mb-4 text-xl font-bold">Split Options</legend>
            {totalPages !== null && (
              <div role="status" aria-live="polite" className="mb-6 flex items-center gap-2 rounded-xl border border-green-100 bg-green-50 p-4 font-medium text-green-800 dark:border-green-900/30 dark:bg-green-900/20 dark:text-green-400">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                Total pages: {totalPages}
              </div>
            )}
            <div>
              <label className="flex min-h-11 items-center space-x-3 cursor-pointer mb-3 rounded-lg focus-within:ring-2 focus-within:ring-red-500 focus-within:ring-offset-2 dark:focus-within:ring-offset-gray-950">
                <input 
                  type="radio" 
                  name="splitMode" 
                  value="extract"
                  checked={mode === "extract"}
                  onChange={() => setMode("extract")}
                  className="w-5 h-5 accent-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                />
                <span className="font-semibold text-gray-900 dark:text-white">Extract selected pages</span>
              </label>
              
              {mode === "extract" && (
                <div className="ml-0 mt-2 sm:ml-8">
                  <label htmlFor="pdf-split-pages" className="sr-only">Pages to extract</label>
                  <input
                    id="pdf-split-pages"
                    type="text"
                    aria-describedby="pdf-split-pages-help"
                    placeholder="e.g., 1,3,5-7"
                    value={pageRange}
                    onChange={(e) => setPageRange(e.target.value)}
                    className="min-h-11 w-full min-w-0 p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900 focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 focus-visible:border-red-500 focus-visible:outline-none transition-all text-gray-900 dark:text-white"
                  />
                  <p id="pdf-split-pages-help" className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    Enter page numbers and/or ranges separated by commas. Max: {totalPages || "?"}
                  </p>
                </div>
              )}
            </div>

            <div>
              <label className="flex min-h-11 items-center space-x-3 cursor-pointer rounded-lg focus-within:ring-2 focus-within:ring-red-500 focus-within:ring-offset-2 dark:focus-within:ring-offset-gray-950">
                <input 
                  type="radio" 
                  name="splitMode" 
                  value="split_all"
                  checked={mode === "split_all"}
                  onChange={() => setMode("split_all")}
                  className="w-5 h-5 accent-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                />
                <span className="font-semibold text-gray-900 dark:text-white">Split every page into separate PDFs</span>
              </label>
              {mode === "split_all" && (
                <p className="ml-8 mt-2 text-sm text-gray-600 dark:text-gray-400">
                  This will generate a ZIP file containing each page as an individual PDF.
                </p>
              )}
            </div>
          </fieldset>
        </div>

        <FileUpload
          onProcess={handleProcess}
          onFileSelect={handleFileSelect}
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
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="min-w-0 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfSplit.howTo.step1") }} />
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="min-w-0 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfSplit.howTo.step2") }} />
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="min-w-0 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfSplit.howTo.step3") }} />
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfSplit.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600 dark:text-red-300">
              <CheckCircle2 className="w-5 h-5" /> <span>{t("tools.pdfSplit.features.item1Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfSplit.features.item1Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600 dark:text-red-300">
              <Zap className="w-5 h-5" /> <span>{t("tools.pdfSplit.features.item2Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfSplit.features.item2Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600 dark:text-red-300">
              <ShieldCheck className="w-5 h-5" /> <span>{t("tools.pdfSplit.features.item3Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfSplit.features.item3Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600 dark:text-red-300">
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
          <HelpCircle className="w-7 h-7 text-red-600 dark:text-red-300" />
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
          <Link href="/pdf-merge" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors">
            <FileStack className="w-6 h-6 text-orange-500" />
            <span className="font-medium">{t("footer.mergePdf")}</span>
          </Link>
          <Link href="/jpg-to-pdf" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors">
            <ImageIcon className="w-6 h-6 text-purple-500" />
            <span className="font-medium">{t("footer.jpgToPdf")}</span>
          </Link>
          <Link href="/pdf-remove-pages" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors">
            <Trash2 className="w-6 h-6 text-red-600 dark:text-red-300" />
            <span className="font-medium">{t("footer.removePages")}</span>
          </Link>
          <Link href="/pdf-rotate" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors">
            <RotateCw className="w-6 h-6 text-green-600 dark:text-green-300" />
            <span className="font-medium">{t("footer.rotatePdf")}</span>
          </Link>
          <Link href="/images-to-pdf" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors">
            <Images className="w-6 h-6 text-indigo-500" />
            <span className="font-medium">{t("footer.imagesToPdf")}</span>
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
