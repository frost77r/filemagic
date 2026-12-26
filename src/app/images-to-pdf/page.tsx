"use client";

import FileUpload from "@/components/FileUpload";
import { ImageIcon, CheckCircle2, ShieldCheck, Zap, HelpCircle, FileStack, Scissors, FileText, Maximize, RotateCw } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

const MAX_IMAGE_COUNT = 100;
const MAX_TOTAL_INPUT_BYTES = 100 * 1024 * 1024;
const MAX_TOTAL_IMAGE_PIXELS = 100_000_000;

export default function ImagesToPdf() {
  const { t } = useI18n();

  const handleProcess = async (files: File[]) => {
    if (files.length === 0) throw new Error("Select at least one image.");
    if (files.length > MAX_IMAGE_COUNT) {
      throw new Error(`Select no more than ${MAX_IMAGE_COUNT} images.`);
    }
    const totalInputBytes = files.reduce((total, file) => total + file.size, 0);
    if (totalInputBytes > MAX_TOTAL_INPUT_BYTES) {
      throw new Error("The combined image size must not exceed 100 MB.");
    }

    const { PDFDocument } = await import("pdf-lib");
    const pdfDoc = await PDFDocument.create();
    let totalImagePixels = 0;

    for (const file of files) {
      try {
        let image;
        
        const extension = file.name.toLowerCase().split(".").pop();
        const type = file.type.toLowerCase();
        const detectedType = type || (extension === "jpg" || extension === "jpeg" ? "image/jpeg" : extension === "png" ? "image/png" : extension === "webp" ? "image/webp" : "");
        if (!["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(detectedType)) {
          throw new Error("Only JPEG, PNG, and WebP images are supported.");
        }

        // Compressed image files can decode to very large pixel buffers. Check the
        // decoded dimensions for every supported format before embedding or drawing.
        const url = URL.createObjectURL(file);
        let img: HTMLImageElement;
        try {
          img = new Image();
          await new Promise<void>((resolve, reject) => {
            img.onload = () => resolve();
            img.onerror = () => reject(new Error("Image load failed"));
            img.src = url;
          });
          const imagePixels = img.naturalWidth * img.naturalHeight;
          if (!Number.isSafeInteger(img.naturalWidth) || !Number.isSafeInteger(img.naturalHeight) || img.naturalWidth <= 0 || img.naturalHeight <= 0 || imagePixels > 20_000_000) {
            throw new Error("Image dimensions are invalid or exceed the 20 megapixel limit.");
          }
          totalImagePixels += imagePixels;
          if (totalImagePixels > MAX_TOTAL_IMAGE_PIXELS) {
            throw new Error("The combined image dimensions exceed the 100 megapixel limit.");
          }
        } finally {
          URL.revokeObjectURL(url);
        }

        if (detectedType === "image/jpeg" || detectedType === "image/jpg") {
          const arrayBuffer = await file.arrayBuffer();
          image = await pdfDoc.embedJpg(arrayBuffer);
        } else if (detectedType === "image/png") {
          const arrayBuffer = await file.arrayBuffer();
          image = await pdfDoc.embedPng(arrayBuffer);
        } else if (detectedType === "image/webp") {
          const canvas = document.createElement("canvas");
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
          const ctx = canvas.getContext("2d");
          if (!ctx) throw new Error("Canvas context unavailable.");
          ctx.drawImage(img, 0, 0);

          const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
          if (!blob) throw new Error("Image conversion to PNG failed.");
          const arrayBuffer = await blob.arrayBuffer();
          image = await pdfDoc.embedPng(arrayBuffer);
        } else {
          throw new Error("Only JPEG, PNG, and WebP images are supported.");
        }

        const page = pdfDoc.addPage([image.width, image.height]);
        page.drawImage(image, {
          x: 0,
          y: 0,
          width: image.width,
          height: image.height,
        });
      } catch (err) {
        console.error(`Error processing ${file.name}:`, err);
        const reason = err instanceof Error ? err.message : "Unknown image processing error.";
        throw new Error(`Failed to process ${file.name}: ${reason}`);
      }
    }

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
    return { blob, fileName: "images_to_pdf.pdf" };
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-blue-700 dark:text-blue-300">
          {t("tools.imagesToPdf.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.imagesToPdf.subtitle")}
        </p>
        <PrivacyBadge localProcessing={true} />
      </div>

      <div className="mb-16">
        <FileUpload
          onProcess={handleProcess}
          acceptedTypes="image/jpeg,image/png,image/webp"
          label={t("tools.imagesToPdf.uploadLabel")}
          multiple={true}
          maxSizeMB={20}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.imagesToPdf.whyTitle")}</h2>
        <p>{t("tools.imagesToPdf.intro.p1")}</p>
        <p>{t("tools.imagesToPdf.intro.p2")}</p>
        <p>{t("tools.imagesToPdf.intro.p3")}</p>

        <h3 className="text-2xl font-bold mt-10 mb-4">{t("tools.imagesToPdf.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            <div className="min-w-0 flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.imagesToPdf.howTo.step1") }} />
            </div>
            <div className="min-w-0 flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.imagesToPdf.howTo.step2") }} />
            </div>
            <div className="min-w-0 flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.imagesToPdf.howTo.step3") }} />
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.imagesToPdf.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600 dark:text-blue-300">
              <CheckCircle2 className="w-5 h-5" /> <span>{t("tools.imagesToPdf.features.item1Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.imagesToPdf.features.item1Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600 dark:text-blue-300">
              <Zap className="w-5 h-5" /> <span>{t("tools.imagesToPdf.features.item2Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.imagesToPdf.features.item2Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600 dark:text-blue-300">
              <ShieldCheck className="w-5 h-5" /> <span>{t("tools.imagesToPdf.features.item3Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.imagesToPdf.features.item3Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600 dark:text-blue-300">
              <ImageIcon className="w-5 h-5" /> <span>{t("tools.imagesToPdf.features.item4Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.imagesToPdf.features.item4Desc")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.imagesToPdf.privacy.title")}</h3>
        <p>{t("tools.imagesToPdf.privacy.desc")}</p>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.imagesToPdf.useCases.title")}</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li dangerouslySetInnerHTML={{ __html: t("tools.imagesToPdf.useCases.item1") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.imagesToPdf.useCases.item2") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.imagesToPdf.useCases.item3") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.imagesToPdf.useCases.item4") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.imagesToPdf.useCases.item5") }} />
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-blue-600 dark:text-blue-300" />
          {t("tools.imagesToPdf.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.imagesToPdf.faq.q1")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.imagesToPdf.faq.a1")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.imagesToPdf.faq.q2")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.imagesToPdf.faq.a2")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.imagesToPdf.faq.q3")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.imagesToPdf.faq.a3")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.imagesToPdf.faq.q4")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.imagesToPdf.faq.a4")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.imagesToPdf.faq.q5")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.imagesToPdf.faq.a5")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">{t("tools.imagesToPdf.exploreMore")}</h3>
        <RelatedTools currentPath="/images-to-pdf" />
      </div>
    </div>
  );
}
