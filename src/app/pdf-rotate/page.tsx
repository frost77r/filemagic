"use client";

import { useI18n } from "@/lib/i18n/context";
import { useRef, useState } from "react";
import FileUpload from "@/components/FileUpload";
import { RotateCw, CheckCircle2, ShieldCheck, Zap, HelpCircle, FileStack, Scissors, Trash2, ImageIcon, Images } from "lucide-react";
import Link from "next/link";

export default function PdfRotate() {
  const { t } = useI18n();
  const [rotation, setRotation] = useState<number>(90);
  const [pageRange, setPageRange] = useState<string>("");
  const [totalPages, setTotalPages] = useState<number | null>(null);
  const fileReadId = useRef(0);

  const handleFileSelect = async (files: File[]) => {
    const readId = ++fileReadId.current;
    if (files.length === 0) {
      setTotalPages(null);
      return;
    }

    setTotalPages(null);
    try {
      const file = files[0];
      const arrayBuffer = await file.arrayBuffer();
      const { PDFDocument } = await import("pdf-lib");
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      if (readId === fileReadId.current) setTotalPages(pdfDoc.getPageCount());
    } catch (e) {
      console.error("Error reading PDF pages", e);
      if (readId === fileReadId.current) setTotalPages(null);
    }
  };

  const parsePageRange = (rangeStr: string, maxPages: number): number[] => {
    if (rangeStr.length > 10_000) {
      throw new Error("Page selection is too long. Please use a shorter page range.");
    }
    const maxSelectedPages = 500;
    const trimmedRange = rangeStr.trim().toLowerCase();
    if (!trimmedRange || trimmedRange === "all") {
      if (maxPages > maxSelectedPages) {
        throw new Error(`Please select no more than ${maxSelectedPages} pages at a time.`);
      }
      return Array.from({ length: maxPages }, (_, i) => i);
    }

    const pages = new Set<number>();
    const parts = trimmedRange.split(",");

    for (const part of parts) {
      const trimmed = part.trim();
      if (!trimmed) {
        throw new Error(`Please enter valid page numbers between 1 and ${maxPages}.`);
      }

      const match = /^(\d+)(?:\s*-\s*(\d+))?$/.exec(trimmed);
      if (!match) {
        throw new Error(`Invalid page selection "${trimmed}". Use page numbers like 1,3,5-7.`);
      }

      const start = Number(match[1]);
      const end = match[2] === undefined ? start : Number(match[2]);
      if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 1 || end > maxPages) {
        throw new Error(`Page numbers must be between 1 and ${maxPages}.`);
      }
      if (start > end) {
        throw new Error("Page ranges must start with the smaller page number.");
      }

      for (let page = start; page <= end; page++) {
        pages.add(page - 1);
        if (pages.size > maxSelectedPages) {
          throw new Error(`Please select no more than ${maxSelectedPages} pages at a time.`);
        }
      }
    }

    return Array.from(pages).sort((a, b) => a - b);
  };

  const handleProcess = async (files: File[]) => {
    const file = files[0];
    const arrayBuffer = await file.arrayBuffer();
    const { PDFDocument, degrees } = await import("pdf-lib");
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    const maxPages = pdfDoc.getPageCount();
    if (maxPages === 0) throw new Error("The selected PDF has no pages to rotate.");

    const pagesToRotate = parsePageRange(pageRange, maxPages);
    const allPages = pdfDoc.getPages();

    pagesToRotate.forEach((pageIndex) => {
      const page = allPages[pageIndex];
      if (page) {
        const currentRotation = page.getRotation().angle;
        page.setRotation(degrees(currentRotation + rotation));
      }
    });

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
    return { blob, fileName: `rotated_${file.name}` };
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-green-700 dark:text-green-300">
          {t("tools.pdfRotate.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.pdfRotate.subtitle")}
        </p>
      </div>

      <div className="max-w-2xl mx-auto mb-8 bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
        {totalPages !== null && (
          <div role="status" aria-live="polite" className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-900/30 text-green-800 dark:text-green-400 rounded-xl font-medium flex items-center gap-2 justify-center">
            <CheckCircle2 className="w-5 h-5" />
            Total pages: {totalPages}
          </div>
        )}

        <fieldset className="text-center mb-8">
          <legend className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
            {t("tools.pdfRotate.angleLabel")}
          </legend>
          <div className="flex flex-wrap justify-center gap-4">
            {[90, 180, 270].map((deg) => (
              <button
                type="button"
                key={deg}
                onClick={() => setRotation(deg)}
                aria-pressed={rotation === deg}
                className={`min-h-11 min-w-20 px-6 py-3 rounded-xl font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950 ${
                  rotation === deg
                  ? "bg-green-700 text-white shadow-lg shadow-green-500/30 scale-105"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {deg}°
              </button>
            ))}
          </div>
        </fieldset>

        <div className="text-left max-w-md mx-auto">
          <label htmlFor="pdf-rotate-pages" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Pages to rotate
          </label>
          <input
            id="pdf-rotate-pages"
            type="text"
            placeholder="All pages or 1,3,5-7"
            value={pageRange}
            onChange={(e) => setPageRange(e.target.value)}
            aria-describedby="pdf-rotate-pages-help"
            className="min-h-11 w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900 focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950 focus-visible:border-green-500 focus-visible:outline-none transition-all text-gray-900 dark:text-white"
          />
          <p id="pdf-rotate-pages-help" className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
            Leave blank or type "all" to rotate every page.
          </p>
        </div>
      </div>

      <div className="mb-16">
        <FileUpload
          onProcess={handleProcess}
          onFileSelect={handleFileSelect}
          acceptedTypes="application/pdf"
          label={t("tools.pdfRotate.uploadLabel")}
          multiple={false}
          maxSizeMB={20}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.pdfRotate.whyTitle")}</h2>
        <p>
          {t("tools.pdfRotate.intro.p1")}
        </p>
        <p>
          {t("tools.pdfRotate.intro.p2")}
        </p>
        <p>
          {t("tools.pdfRotate.intro.p3")}
        </p>

        <h3 className="text-2xl font-bold mt-10 mb-4">{t("tools.pdfRotate.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfRotate.howTo.step1") }} />
            </div>
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfRotate.howTo.step2") }} />
            </div>
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfRotate.howTo.step3") }} />
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfRotate.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600 dark:text-green-300">
              <CheckCircle2 className="w-5 h-5" /> <span>{t("tools.pdfRotate.features.item1Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfRotate.features.item1Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600 dark:text-green-300">
              <Zap className="w-5 h-5" /> <span>{t("tools.pdfRotate.features.item2Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfRotate.features.item2Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600 dark:text-green-300">
              <ShieldCheck className="w-5 h-5" /> <span>{t("tools.pdfRotate.features.item3Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfRotate.features.item3Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600 dark:text-green-300">
              <RotateCw className="w-5 h-5" /> <span>{t("tools.pdfRotate.features.item4Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfRotate.features.item4Desc")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfRotate.privacy.title")}</h3>
        <p>
          {t("tools.pdfRotate.privacy.desc")}
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfRotate.useCases.title")}</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfRotate.useCases.item1") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfRotate.useCases.item2") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfRotate.useCases.item3") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfRotate.useCases.item4") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfRotate.useCases.item5") }} />
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-green-600 dark:text-green-300" />
          {t("tools.pdfRotate.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfRotate.faq.q1")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfRotate.faq.a1")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfRotate.faq.q2")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfRotate.faq.a2")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfRotate.faq.q3")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfRotate.faq.a3")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfRotate.faq.q4")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfRotate.faq.a4")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfRotate.faq.q5")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfRotate.faq.a5")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">{t("tools.pdfRotate.exploreMore")}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
          <Link href="/pdf-merge" className="min-h-11 min-w-0 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <FileStack className="w-6 h-6 shrink-0 text-orange-500" />
            <span className="min-w-0 break-words font-medium">{t("footer.mergePdf")}</span>
          </Link>
          <Link href="/pdf-split" className="min-h-11 min-w-0 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <Scissors className="w-6 h-6 shrink-0 text-red-500" />
            <span className="min-w-0 break-words font-medium">{t("footer.splitPdf")}</span>
          </Link>
          <Link href="/pdf-remove-pages" className="min-h-11 min-w-0 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <Trash2 className="w-6 h-6 shrink-0 text-red-600 dark:text-red-300" />
            <span className="min-w-0 break-words font-medium">{t("footer.removePages")}</span>
          </Link>
          <Link href="/jpg-to-pdf" className="min-h-11 min-w-0 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <ImageIcon className="w-6 h-6 shrink-0 text-purple-500" />
            <span className="min-w-0 break-words font-medium">{t("footer.jpgToPdf")}</span>
          </Link>
          <Link href="/images-to-pdf" className="min-h-11 min-w-0 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <Images className="w-6 h-6 shrink-0 text-indigo-500" />
            <span className="min-w-0 break-words font-medium">{t("footer.imagesToPdf")}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
