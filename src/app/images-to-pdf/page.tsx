"use client";

import FileUpload from "@/components/FileUpload";
import { ImageIcon, CheckCircle2, ShieldCheck, Zap, HelpCircle, FileStack, Scissors, FileText, Maximize, RotateCw } from "lucide-react";
import Link from "next/link";
import { PDFDocument } from "pdf-lib";
import { useI18n } from "@/lib/i18n/context";

export default function ImagesToPdf() {
  const { t } = useI18n();

  const handleProcess = async (files: File[]) => {
    const pdfDoc = await PDFDocument.create();

    for (const file of files) {
      try {
        let image;
        
        if (file.type === "image/jpeg" || file.type === "image/jpg") {
          const arrayBuffer = await file.arrayBuffer();
          image = await pdfDoc.embedJpg(arrayBuffer);
        } else if (file.type === "image/png") {
          const arrayBuffer = await file.arrayBuffer();
          image = await pdfDoc.embedPng(arrayBuffer);
        } else if (file.type === "image/webp") {
          const url = URL.createObjectURL(file);
          const img = new Image();
          await new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = () => reject(new Error("Image load failed"));
            img.src = url;
          });
          
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext("2d");
          if (!ctx) throw new Error("Canvas context null");
          ctx.drawImage(img, 0, 0);
          
          const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
          URL.revokeObjectURL(url);
          
          if (!blob) throw new Error("Canvas toBlob failed");
          const arrayBuffer = await blob.arrayBuffer();
          image = await pdfDoc.embedPng(arrayBuffer);
        } else {
          // Fallback to attempting JPG if type is unknown
          const arrayBuffer = await file.arrayBuffer();
          image = await pdfDoc.embedJpg(arrayBuffer);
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
        throw new Error(`Failed to process ${file.name}`);
      }
    }

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
    return { blob, fileName: "images_to_pdf.pdf" };
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
          {t("tools.imagesToPdf.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.imagesToPdf.subtitle")}
        </p>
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
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.imagesToPdf.howTo.step1") }} />
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.imagesToPdf.howTo.step2") }} />
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.imagesToPdf.howTo.step3") }} />
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.imagesToPdf.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
              <CheckCircle2 className="w-5 h-5" /> <span>{t("tools.imagesToPdf.features.item1Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.imagesToPdf.features.item1Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
              <Zap className="w-5 h-5" /> <span>{t("tools.imagesToPdf.features.item2Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.imagesToPdf.features.item2Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
              <ShieldCheck className="w-5 h-5" /> <span>{t("tools.imagesToPdf.features.item3Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.imagesToPdf.features.item3Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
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
          <HelpCircle className="w-7 h-7 text-blue-600" />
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
          <Link href="/pdf-merge" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <FileStack className="w-6 h-6 text-orange-500" />
            <span className="font-medium">{t("footer.mergePdf")}</span>
          </Link>
          <Link href="/pdf-split" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <Scissors className="w-6 h-6 text-red-500" />
            <span className="font-medium">{t("footer.splitPdf")}</span>
          </Link>
          <Link href="/jpg-to-pdf" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <ImageIcon className="w-6 h-6 text-purple-500" />
            <span className="font-medium">{t("footer.jpgToPdf")}</span>
          </Link>
          <Link href="/image-compressor" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <Zap className="w-6 h-6 text-orange-500" />
            <span className="font-medium">{t("footer.compressImage")}</span>
          </Link>
          <Link href="/image-resizer" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <Maximize className="w-6 h-6 text-purple-500" />
            <span className="font-medium">{t("footer.resizeImage")}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
