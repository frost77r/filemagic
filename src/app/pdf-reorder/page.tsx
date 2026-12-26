"use client";

import { useState, useRef } from "react";
import FileUpload from "@/components/FileUpload";
import { Layers, CheckCircle2, ShieldCheck, Zap, HelpCircle, Info, Download, Trash2, ArrowLeft, ArrowRight, GripVertical } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import RelatedTools from "@/components/RelatedTools";
import PrivacyBadge from "@/components/PrivacyBadge";

export default function PdfReorder() {
  const { t } = useI18n();
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<{ id: number; dataUrl: string; originalIndex: number }[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const selectionId = useRef(0);
  const [notice, setNotice] = useState("");

  const onFileSelect = async (files: File[]) => {
    const currentSelection = ++selectionId.current;
    if (files.length === 0) {
      setFile(null);
      setPages([]);
      setIsProcessing(false);
      return;
    }
    const selectedFile = files[0];
    setFile(selectedFile);
    setPages([]);
    setIsProcessing(true);

    try {
      const pdfjs = await import("pdfjs-dist");
      // Use the bundled PDF.js worker so processing stays local and does not
      // depend on a CDN-hosted worker (disableWorker is not a valid option
      // in this pdfjs-dist version and fails type checking).
      pdfjs.GlobalWorkerOptions.workerSrc = new URL(
        "pdfjs-dist/build/pdf.worker.min.mjs",
        import.meta.url
      ).toString();

      const arrayBuffer = await selectedFile.arrayBuffer();
      const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
      if (currentSelection !== selectionId.current) return;
      if (pdf.numPages === 0) throw new Error("The PDF has no pages to reorder.");
      if (pdf.numPages > 500) throw new Error("Reordering is limited to 500 pages at a time to keep browser memory usage manageable.");

      const pageThumbnails = [];
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas rendering is unavailable in this browser.");

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 0.3 }); // Small thumbnails
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        if (context) {
          await page.render({ canvasContext: context, viewport, canvas: canvas as any }).promise;
          if (currentSelection !== selectionId.current) return;
          pageThumbnails.push({
            id: i,
            dataUrl: canvas.toDataURL("image/jpeg", 0.7),
            originalIndex: i - 1
          });
        }
      }
      if (currentSelection === selectionId.current) setPages(pageThumbnails);
    } catch (err) {
      if (currentSelection !== selectionId.current) return;
      console.error("Error loading PDF for reordering:", err);
      alert("Failed to load PDF. Ensure it's not encrypted.");
      setFile(null);
      setPages([]);
    } finally {
      if (currentSelection === selectionId.current) setIsProcessing(false);
    }
  };

  const movePage = (index: number, direction: "left" | "right") => {
    const newPages = [...pages];
    const targetIndex = direction === "left" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= pages.length) return;
    
    [newPages[index], newPages[targetIndex]] = [newPages[targetIndex], newPages[index]];
    setPages(newPages);
  };

  const removePage = (index: number) => {
    if (pages.length <= 1) return;
    setPages(pages.filter((_, i) => i !== index));
  };

  const handleDownload = async () => {
    if (!file || isProcessing || pages.length === 0) return;
    const currentSelection = selectionId.current;
    const selectedFile = file;
    const selectedPages = pages;
    setIsProcessing(true);
    setNotice("");

    // Yield to the main thread so the "processing" state can render
    await new Promise((resolve) => setTimeout(resolve, 50));

    try {
      const arrayBuffer = await selectedFile.arrayBuffer();
      if (currentSelection !== selectionId.current) return;
      const { PDFDocument } = await import("pdf-lib");
      if (currentSelection !== selectionId.current) return;
      const srcDoc = await PDFDocument.load(arrayBuffer);
      const newDoc = await PDFDocument.create();
      const pageIndices = selectedPages.map(p => p.originalIndex);
      const copiedPages = await newDoc.copyPages(srcDoc, pageIndices);
      if (currentSelection !== selectionId.current) return;
      copiedPages.forEach(page => newDoc.addPage(page));

      const pdfBytes = await newDoc.save();
      if (currentSelection !== selectionId.current) return;
      const blob = new Blob([pdfBytes as any], { type: "application/pdf" });
      const link = document.createElement("a");
      const downloadUrl = URL.createObjectURL(blob);
      link.href = downloadUrl;
      link.download = `reordered_${selectedFile.name}`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
      setNotice("Download started.");
    } catch (err) {
      if (currentSelection !== selectionId.current) return;
      console.error("Error saving reordered PDF:", err);
      setNotice("Failed to save reordered PDF. Please try again.");
    } finally {
      if (currentSelection === selectionId.current) setIsProcessing(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-blue-700 dark:text-blue-300">
          {t("tools.pdfReorder.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.pdfReorder.subtitle")}
        </p>
        <PrivacyBadge />
      </div>

      {!file ? (
        <div className="mb-16">
          <FileUpload
            onFileSelect={onFileSelect}
            acceptedTypes="application/pdf"
            label={t("tools.pdfReorder.uploadLabel")}
            multiple={false}
            maxSizeMB={30}
          />
        </div>
      ) : (
        <div className="mb-16">
          <div className="bg-white dark:bg-gray-950 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-xl">
             <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div className="min-w-0">
                   <h3 className="break-all text-xl font-bold text-gray-900 dark:text-white">{file.name}</h3>
                   <p className="text-sm text-gray-500 dark:text-gray-400" role="status" aria-live="polite">{pages.length} pages</p>
                   {isProcessing && <p className="mt-1 text-sm font-medium text-blue-700 dark:text-blue-300" role="status" aria-live="polite">Preparing PDF pages…</p>}
                </div>
                <div className="flex flex-wrap gap-3">
                   <button
                     type="button"
                     onClick={() => { selectionId.current += 1; setFile(null); setPages([]); setIsProcessing(false); setNotice(""); }}
                     className="min-h-11 rounded-sm px-6 py-2 text-gray-600 dark:text-gray-300 font-bold hover:text-red-500 dark:hover:text-red-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-red-300 dark:focus-visible:ring-offset-gray-950"
                   >
                     Reset
                   </button>
                   <button
                     type="button"
                     onClick={handleDownload}
disabled={isProcessing || pages.length === 0}
                     className="min-h-11 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-8 shadow-lg shadow-blue-500/30 transition-all flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                   >
                     {isProcessing ? "Processing..." : "Save & Download"} <Download className="w-4 h-4" />
                   </button>
                </div>
             </div>
             {notice && <p role="status" className="mb-6 text-sm text-green-600 dark:text-green-400">{notice}</p>}

             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                {pages.map((page, index) => (
                   <div key={page.id} className="group relative bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-2 transition-all hover:border-blue-400">
                      <div className="aspect-[3/4] bg-white rounded overflow-hidden mb-2 shadow-sm">
                         <img src={page.dataUrl} alt={`Page ${index + 1}`} className="w-full h-full object-contain" />
                      </div>
                      <div className="flex items-center justify-between gap-1">
                         <span className="text-xs font-bold text-gray-500 dark:text-gray-400">#{index + 1}</span>
                         <div className="flex gap-1">
                            <button type="button" aria-label={`Move page ${index + 1} left`} onClick={() => movePage(index, "left")} disabled={isProcessing || index === 0} className="min-h-11 min-w-11 rounded p-2 text-gray-700 hover:bg-gray-200 dark:text-gray-200 dark:hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-1 focus-visible:ring-offset-gray-50 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 disabled:opacity-30">
                               <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                            </button>
                            <button type="button" aria-label={`Move page ${index + 1} right`} onClick={() => movePage(index, "right")} disabled={isProcessing || index === pages.length - 1} className="min-h-11 min-w-11 rounded p-2 text-gray-700 hover:bg-gray-200 dark:text-gray-200 dark:hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 focus-visible:ring-offset-1 focus-visible:ring-offset-gray-50 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-blue-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 disabled:opacity-30">
                               <ArrowRight className="w-3 h-3" aria-hidden="true" />
                            </button>
                            <button type="button" aria-label={`Remove page ${index + 1}`} onClick={() => removePage(index)} disabled={isProcessing || pages.length <= 1} className="min-h-11 min-w-11 rounded p-2 text-gray-700 hover:text-red-600 dark:text-gray-200 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-1 focus-visible:ring-offset-gray-50 dark:focus-visible:ring-red-300 dark:focus-visible:ring-offset-gray-900 disabled:cursor-not-allowed disabled:opacity-40">
                               <Trash2 className="w-3 h-3" aria-hidden="true" />
                            </button>
                         </div>
                      </div>
                   </div>
                ))}
             </div>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.pdfReorder.whyTitle")}</h2>
        <p>{t("tools.pdfReorder.intro.p1")}</p>
        <p>{t("tools.pdfReorder.intro.p2")}</p>

        <h3 className="text-2xl font-bold mt-10 mb-4">{t("tools.pdfReorder.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="min-w-0 flex-1 text-gray-700 dark:text-gray-300">{t("tools.pdfReorder.howTo.step1")}</p>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="min-w-0 flex-1 text-gray-700 dark:text-gray-300">{t("tools.pdfReorder.howTo.step2")}</p>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="min-w-0 flex-1 text-gray-700 dark:text-gray-300">{t("tools.pdfReorder.howTo.step3")}</p>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfReorder.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2 mb-2 font-bold text-blue-600 dark:text-blue-300">
                <CheckCircle2 className="w-5 h-5" /> <span>{t(`tools.pdfReorder.features.item${i}Title`)}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t(`tools.pdfReorder.features.item${i}Desc`)}</p>
            </div>
          ))}
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfReorder.privacy.title")}</h3>
        <p>{t("tools.pdfReorder.privacy.desc")}</p>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-blue-600 dark:text-blue-300" />
          {t("tools.pdfReorder.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <h4 className="font-bold text-lg mb-2">{t(`tools.pdfReorder.faq.q${i}`)}</h4>
              <p className="text-gray-600 dark:text-gray-400">{t(`tools.pdfReorder.faq.a${i}`)}</p>
            </div>
          ))}
        </div>

        <RelatedTools currentPath="/pdf-reorder" />
      </div>
    </div>
  );
}
