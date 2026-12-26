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
      // Use the bundled PDF.js worker so conversion stays local and does not
      // depend on a CDN-hosted worker.
      pdfjs.GlobalWorkerOptions.workerSrc = new URL(
        "pdfjs-dist/build/pdf.worker.min.mjs",
        import.meta.url
      ).toString();
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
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
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-emerald-700 dark:text-emerald-300">
          {t("tools.pdfToImages.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.pdfToImages.subtitle")}
        </p>
        <PrivacyBadge />
      </div>

      <fieldset className="max-w-4xl mx-auto mb-8 bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-wrap items-center justify-center gap-4">
        <legend className="sr-only">Output format</legend>
        <span aria-hidden="true" className="font-bold text-gray-700 dark:text-gray-300">Output Format:</span>
        <div className="flex gap-2">
          {(["png", "jpeg"] as const).map((f) => (
            <button
              type="button"
              key={f}
              onClick={() => setFormat(f)}
              aria-label={`Output format: ${f}`}
              aria-pressed={format === f}
              className={`min-h-11 min-w-16 rounded-full px-4 py-2 text-sm font-bold uppercase transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950 dark:focus-visible:ring-emerald-300 ${
                format === f
                  ? "bg-emerald-700 text-white shadow-md shadow-emerald-500/20 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mb-16">
        <FileUpload
          onProcess={handleProcess}
          acceptedTypes="application/pdf"
          label={t("tools.pdfToImages.uploadLabel")}
          multiple={false}
          maxSizeMB={30}
        />
        <div className="mt-4 flex min-w-0 items-start justify-center gap-2 text-sm text-gray-600 text-center dark:text-gray-400">
          <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
          <p className="min-w-0">Processing long PDFs may take some time as each page is rendered locally.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.pdfToImages.whyTitle")}</h2>
        <p>{t("tools.pdfToImages.intro.p1")}</p>
        <p>{t("tools.pdfToImages.intro.p2")}</p>

        <h3 className="text-2xl font-bold mt-10 mb-4">{t("tools.pdfToImages.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300">{t("tools.pdfToImages.howTo.step1")}</p>
            </div>
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300">{t("tools.pdfToImages.howTo.step2")}</p>
            </div>
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfToImages.howTo.step3") }} />
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfToImages.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2 mb-2 font-bold text-emerald-600 dark:text-emerald-300">
                <CheckCircle2 className="w-5 h-5" /> <span>{t(`tools.pdfToImages.features.item${i}Title`)}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t(`tools.pdfToImages.features.item${i}Desc`)}</p>
            </div>
          ))}
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfToImages.privacy.title")}</h3>
        <p>{t("tools.pdfToImages.privacy.desc")}</p>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-emerald-600 dark:text-emerald-300" />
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
