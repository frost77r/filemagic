"use client";

import { useState } from "react";
import FileUpload from "@/components/FileUpload";
import { FileImage, CheckCircle2, ShieldCheck, Zap, HelpCircle, Info, Download } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import RelatedTools from "@/components/RelatedTools";
import PrivacyBadge from "@/components/PrivacyBadge";

export default function PdfToImages() {
  const { t } = useI18n();
  const [format, setFormat] = useState<"png" | "jpeg">("png");

  const handleProcess = async (files: File[]) => {
    const file = files[0];
    // Keep one export internally consistent if the selector changes while pages render.
    const outputFormat = format;

    try {
      // Import PDF.js dynamically
      const pdfjs = await import("pdfjs-dist");
      // Render in the browser's main thread so conversion stays local and does not
      // depend on a CDN-hosted PDF.js worker.
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjs.getDocument({ data: arrayBuffer, disableWorker: true }).promise;
      if (pdf.numPages === 0) {
        throw new Error("This PDF contains no pages to convert.");
      }
      if (pdf.numPages > 500) {
        throw new Error("This PDF has too many pages to convert at once (maximum 500).");
      }

      const JSZip = (await import("jszip")).default;
      const zip = new JSZip();
      
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas rendering is unavailable in this browser.");

      const MAX_RENDERED_PIXELS_PER_PAGE = 20_000_000;
      const MAX_TOTAL_RENDERED_PIXELS = 100_000_000;
      let totalRenderedPixels = 0;
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 2.0 }); // Higher scale for better quality
        const pagePixels = viewport.width * viewport.height;
        if (!Number.isFinite(pagePixels) || viewport.width <= 0 || viewport.height <= 0 || pagePixels > MAX_RENDERED_PIXELS_PER_PAGE) {
          throw new Error(`Page ${i} is too large to render safely (maximum 20 megapixels per page).`);
        }
        totalRenderedPixels += pagePixels;
        if (totalRenderedPixels > MAX_TOTAL_RENDERED_PIXELS) {
          throw new Error("This PDF exceeds the 100 megapixel total rendering limit. Convert fewer or smaller pages at a time.");
        }

        canvas.height = viewport.height;
        canvas.width = viewport.width;

        if (context) {
          await page.render({
            canvasContext: context,
            viewport: viewport,
            canvas: canvas as any
          }).promise;

          const blob = await new Promise<Blob | null>((resolve) =>
            canvas.toBlob(resolve, `image/${outputFormat}`, 0.9)
          );

          if (!blob || blob.type !== `image/${outputFormat}`) throw new Error(`Could not encode page ${i} as ${outputFormat.toUpperCase()}.`);
          zip.file(`page_${i}.${outputFormat}`, blob);
        }
      }

      const zipBlob = await zip.generateAsync({ type: "blob" });
      const baseName = file.name.substring(0, file.name.lastIndexOf(".")) || file.name;
      return { blob: zipBlob, fileName: `${baseName}_images.zip` };

    } catch (err) {
      console.error("PDF to Image conversion error:", err);
      if (err instanceof Error && (
        err.message === "This PDF contains no pages to convert." ||
        err.message === "This PDF has too many pages to convert at once (maximum 500)." ||
        err.message.startsWith("Page ") && err.message.includes("too large to render safely") ||
        err.message.startsWith("This PDF exceeds the 100 megapixel total rendering limit.")
      )) {
        throw err;
      }
      throw new Error("Failed to convert PDF to images. Please ensure the file is not corrupted or password protected.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent">
          {t("tools.pdfToImages.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.pdfToImages.subtitle")}
        </p>
        <PrivacyBadge />
      </div>

      <div className="max-w-4xl mx-auto mb-8 bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-wrap items-center justify-center gap-4">
        <label className="font-bold text-gray-700 dark:text-gray-300">Output Format:</label>
        <div className="flex gap-2">
          {(["png", "jpeg"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFormat(f)}
              className={`px-4 py-2 rounded-full text-sm font-bold uppercase transition-all ${
                format === f
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-500/20"
                  : "bg-gray-100 dark:bg-gray-900 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-800"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-16">
        <FileUpload
          onProcess={handleProcess}
          acceptedTypes="application/pdf"
          label={t("tools.pdfToImages.uploadLabel")}
          multiple={false}
          maxSizeMB={30}
        />
        <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500 text-center">
          <Info className="w-4 h-4 text-emerald-500" />
          <p>Processing long PDFs may take some time as each page is rendered locally.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.pdfToImages.whyTitle")}</h2>
        <p>{t("tools.pdfToImages.intro.p1")}</p>
        <p>{t("tools.pdfToImages.intro.p2")}</p>

        <h3 className="text-2xl font-bold mt-10 mb-4">{t("tools.pdfToImages.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300">{t("tools.pdfToImages.howTo.step1")}</p>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300">{t("tools.pdfToImages.howTo.step2")}</p>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfToImages.howTo.step3") }} />
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfToImages.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2 mb-2 font-bold text-emerald-600">
                <CheckCircle2 className="w-5 h-5" /> <span>{t(`tools.pdfToImages.features.item${i}Title`)}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t(`tools.pdfToImages.features.item${i}Desc`)}</p>
            </div>
          ))}
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfToImages.privacy.title")}</h3>
        <p>{t("tools.pdfToImages.privacy.desc")}</p>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-emerald-600" />
          {t("tools.pdfToImages.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <h4 className="font-bold text-lg mb-2">{t(`tools.pdfToImages.faq.q${i}`)}</h4>
              <p className="text-gray-600 dark:text-gray-400">{t(`tools.pdfToImages.faq.a${i}`)}</p>
            </div>
          ))}
        </div>

        <RelatedTools currentPath="/pdf-to-images" />
      </div>
    </div>
  );
}
