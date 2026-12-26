"use client";

import { useState } from "react";
import FileUpload from "@/components/FileUpload";
import { ImageIcon, ShieldCheck, Zap, HelpCircle, FileStack, Scissors, Download, CheckCircle2, Info, Maximize, Images } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

export default function ImageCompressor() {
  const { t } = useI18n();
  const [compressionInfo, setCompressionInfo] = useState<{ original: string; compressed: string; ratio: string } | null>(null);

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleProcess = async (files: File[]) => {
    const file = files[0];
    const options = {
      maxSizeMB: 1,
      maxWidthOrHeight: 1920,
      useWebWorker: true,
    };

    try {
      const imageCompression = (await import("browser-image-compression")).default;
      const compressedFile = await imageCompression(file, options);
      const ratio = (((file.size - compressedFile.size) / file.size) * 100).toFixed(1);

      setCompressionInfo({
        original: formatSize(file.size),
        compressed: formatSize(compressedFile.size),
        ratio: ratio + "%",
      });

      return {
        blob: compressedFile,
        fileName: `compressed_${file.name}`,
      };
    } catch (error) {
      console.error("Compression error:", error);
      throw new Error("Failed to compress image. Please try another file.");
    }
  };

  const successMessage = compressionInfo
    ? (() => {
      const change = Number.parseFloat(compressionInfo.ratio);
      const description = change >= 0 ? `Reduced by ${compressionInfo.ratio}` : `Increased by ${Math.abs(change).toFixed(1)}%`;
      return `Successfully processed! Original: ${compressionInfo.original} → Output: ${compressionInfo.compressed} (${description})`;
    })()
    : "Your image has been compressed locally and is ready.";

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-orange-700 dark:text-orange-300">
          {t("tools.compressImage.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.compressImage.subtitle")}
        </p>
        <PrivacyBadge localProcessing={true} />
      </div>

      <div className="mb-16">
        <FileUpload
          onProcess={handleProcess}
          onFileSelect={() => setCompressionInfo(null)}
          acceptedTypes="image/jpeg,image/png,image/webp"
          label={t("tools.compressImage.uploadLabel")}
          multiple={false}
          maxSizeMB={20}
          successMessage={successMessage}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.compressImage.whyTitle")}</h2>
        <p>{t("tools.compressImage.intro.p1")}</p>
        <p>{t("tools.compressImage.intro.p2")}</p>

        <h3 className="text-2xl font-bold mt-10 mb-4 text-orange-600 dark:text-orange-300">{t("tools.compressImage.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="min-w-0 flex-1 text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.compressImage.howTo.step1") }} />
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="min-w-0 flex-1 text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.compressImage.howTo.step2") }} />
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="min-w-0 flex-1 text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.compressImage.howTo.step3") }} />
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.compressImage.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-orange-600 dark:text-orange-300">
              <Zap className="w-5 h-5" /> <span>{t("tools.compressImage.features.item1Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.compressImage.features.item1Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-orange-600 dark:text-orange-300">
              <ShieldCheck className="w-5 h-5" /> <span>{t("tools.compressImage.features.item2Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.compressImage.features.item2Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-orange-600 dark:text-orange-300">
              <Info className="w-5 h-5" /> <span>{t("tools.compressImage.features.item3Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.compressImage.features.item3Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-orange-600 dark:text-orange-300">
              <Download className="w-5 h-5" /> <span>{t("tools.compressImage.features.item4Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.compressImage.features.item4Desc")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.compressImage.privacy.title")}</h3>
        <p>{t("tools.compressImage.privacy.desc")}</p>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.compressImage.optimizationTitle")}</h3>
        <p>{t("tools.compressImage.optimizationIntro")}</p>
        <ul className="list-disc pl-6 space-y-2">
          <li dangerouslySetInnerHTML={{ __html: t("tools.compressImage.optimizationItems.0") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.compressImage.optimizationItems.1") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.compressImage.optimizationItems.2") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.compressImage.optimizationItems.3") }} />
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-orange-600 dark:text-orange-300" />
          {t("tools.compressImage.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.compressImage.faq.q1")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.compressImage.faq.a1")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.compressImage.faq.q2")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.compressImage.faq.a2")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.compressImage.faq.q3")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.compressImage.faq.a3")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.compressImage.faq.q4")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.compressImage.faq.a4")}</p>
          </div>
        </div>

        <RelatedTools currentPath="/image-compressor" />

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
