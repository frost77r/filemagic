"use client";

import FileUpload from "@/components/FileUpload";
import { Image as ImageIcon, CheckCircle2, ShieldCheck, Zap, HelpCircle, FileStack, Scissors, Trash2, RotateCw, Images } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";

const MAX_IMAGE_COUNT = 100;
const MAX_TOTAL_INPUT_BYTES = 100 * 1024 * 1024;
const MAX_TOTAL_IMAGE_PIXELS = 100_000_000;
const MAX_IMAGE_PIXELS = 20_000_000;

export default function JpgToPdf() {
  const { t } = useI18n();
  const handleProcess = async (files: File[]) => {
    if (files.length === 0) throw new Error("Select at least one image.");
    if (files.length > MAX_IMAGE_COUNT) {
      throw new Error(`Select no more than ${MAX_IMAGE_COUNT} images.`);
    }
    const totalSize = files.reduce((total, file) => total + file.size, 0);
    if (totalSize > MAX_TOTAL_INPUT_BYTES) {
      throw new Error("The combined image size must not exceed 100 MB.");
    }

    const { PDFDocument } = await import("pdf-lib");
    const pdfDoc = await PDFDocument.create();
    let totalImagePixels = 0;

    for (const file of files) {
      const type = file.type.toLowerCase();
      const extension = file.name.split(".").pop()?.toLowerCase();
      if (!(type === "image/jpeg" || type === "image/jpg" || (!type && (extension === "jpg" || extension === "jpeg")) || type === "image/png" || (!type && extension === "png"))) {
        throw new Error(`Unsupported image format: ${type || extension || "unknown"}. Please use JPG or PNG.`);
      }

      const url = URL.createObjectURL(file);
      try {
        const dimensions = await new Promise<{ width: number; height: number }>((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
          img.onerror = () => reject(new Error(`Failed to read image dimensions for ${file.name}.`));
          img.src = url;
        });
        const imagePixels = dimensions.width * dimensions.height;
        if (!Number.isSafeInteger(dimensions.width) || !Number.isSafeInteger(dimensions.height) || dimensions.width <= 0 || dimensions.height <= 0 || imagePixels > MAX_IMAGE_PIXELS) {
          throw new Error(`${file.name} has invalid dimensions or exceeds the 20 megapixel limit.`);
        }
        totalImagePixels += imagePixels;
        if (totalImagePixels > MAX_TOTAL_IMAGE_PIXELS) {
          throw new Error("The combined image dimensions exceed the 100 megapixel limit.");
        }
      } finally {
        URL.revokeObjectURL(url);
      }

      const arrayBuffer = await file.arrayBuffer();
      let image;
      if (type === "image/jpeg" || type === "image/jpg" || (!type && (extension === "jpg" || extension === "jpeg"))) {
        image = await pdfDoc.embedJpg(arrayBuffer);
      } else {
        image = await pdfDoc.embedPng(arrayBuffer);
      }

      const page = pdfDoc.addPage([image.width, image.height]);
      page.drawImage(image, {
        x: 0,
        y: 0,
        width: image.width,
        height: image.height,
      });
    }

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
    return { blob, fileName: "images_to_pdf.pdf" };
  };
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-purple-700 dark:text-purple-300">
          {t("tools.jpgToPdf.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.jpgToPdf.subtitle")}
        </p>
      </div>

      <div className="mb-16">
        <FileUpload
          onProcess={handleProcess}
          acceptedTypes="image/jpeg,image/png"
          label={t("tools.jpgToPdf.uploadLabel")}
          multiple={true}
          maxSizeMB={10}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.jpgToPdf.whyTitle")}</h2>
        <p>{t("tools.jpgToPdf.intro.p1")}</p>
        <p>{t("tools.jpgToPdf.intro.p2")}</p>

        <h3 className="text-2xl font-bold mt-10 mb-4">{t("tools.jpgToPdf.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.jpgToPdf.howTo.step1") }} />
            </div>
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.jpgToPdf.howTo.step2") }} />
            </div>
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.jpgToPdf.howTo.step3") }} />
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.jpgToPdf.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-purple-600 dark:text-purple-300">
              <CheckCircle2 className="w-5 h-5" /> <span>{t("tools.jpgToPdf.features.item1Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.jpgToPdf.features.item1Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-purple-600 dark:text-purple-300">
              <Zap className="w-5 h-5" /> <span>{t("tools.jpgToPdf.features.item2Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.jpgToPdf.features.item2Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-purple-600 dark:text-purple-300">
              <ShieldCheck className="w-5 h-5" /> <span>{t("tools.jpgToPdf.features.item3Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.jpgToPdf.features.item3Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-purple-600 dark:text-purple-300">
              <ImageIcon className="w-5 h-5" /> <span>{t("tools.jpgToPdf.features.item4Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.jpgToPdf.features.item4Desc")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.jpgToPdf.privacy.title")}</h3>
        <p>
          {t("tools.jpgToPdf.privacy.desc")}
          {" "}For more details, please visit our <Link href="/file-security" className="text-purple-600 dark:text-purple-300 hover:underline">{t("nav.fileSecurity")}</Link> page.
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.jpgToPdf.useCases.title")}</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li dangerouslySetInnerHTML={{ __html: t("tools.jpgToPdf.useCases.item1") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.jpgToPdf.useCases.item2") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.jpgToPdf.useCases.item3") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.jpgToPdf.useCases.item4") }} />
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-purple-600 dark:text-purple-300" />
          {t("tools.jpgToPdf.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.jpgToPdf.faq.q1")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.jpgToPdf.faq.a1")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.jpgToPdf.faq.q2")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.jpgToPdf.faq.a2")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.jpgToPdf.faq.q3")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.jpgToPdf.faq.a3")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.jpgToPdf.faq.q4")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.jpgToPdf.faq.a4")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.jpgToPdf.faq.q5")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.jpgToPdf.faq.a5")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">{t("tools.jpgToPdf.exploreMore")}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
          <Link href="/pdf-merge" className="min-h-11 min-w-0 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-purple-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <FileStack className="w-6 h-6 text-orange-500" />
            <span className="min-w-0 break-words font-medium">{t("footer.mergePdf")}</span>
          </Link>
          <Link href="/pdf-split" className="min-h-11 min-w-0 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-purple-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <Scissors className="w-6 h-6 text-red-500" />
            <span className="min-w-0 break-words font-medium">{t("footer.splitPdf")}</span>
          </Link>
          <Link href="/pdf-remove-pages" className="min-h-11 min-w-0 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-purple-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <Trash2 className="w-6 h-6 text-red-600 dark:text-red-300" />
            <span className="min-w-0 break-words font-medium">{t("footer.removePages")}</span>
          </Link>
          <Link href="/pdf-rotate" className="min-h-11 min-w-0 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-purple-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <RotateCw className="w-6 h-6 text-green-600 dark:text-green-300" />
            <span className="min-w-0 break-words font-medium">{t("footer.rotatePdf")}</span>
          </Link>
          <Link href="/images-to-pdf" className="min-h-11 min-w-0 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-purple-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <Images className="w-6 h-6 text-indigo-500" />
            <span className="min-w-0 break-words font-medium">{t("footer.imagesToPdf")}</span>
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
