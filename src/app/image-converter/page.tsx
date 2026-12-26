"use client";

import { useState } from "react";
import FileUpload from "@/components/FileUpload";
import { ArrowRightLeft, CheckCircle2, ShieldCheck, Zap, HelpCircle, Info } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import RelatedTools from "@/components/RelatedTools";
import PrivacyBadge from "@/components/PrivacyBadge";

export default function ImageConverter() {
  const { t } = useI18n();
  const [targetFormat, setTargetFormat] = useState<"webp" | "jpeg" | "png">("webp");

  const handleProcess = async (files: File[]) => {
    const maxFiles = 100;
    const maxBatchBytes = 100 * 1024 * 1024;
    if (files.length > maxFiles) {
      throw new Error(`Please convert no more than ${maxFiles} images at a time.`);
    }
    if (files.reduce((total, file) => total + file.size, 0) > maxBatchBytes) {
      throw new Error("The total size of selected images must not exceed 100 MB.");
    }

    // Keep each batch internally consistent if the format selector changes while images are decoding.
    const format = targetFormat;
    const results: { blob: Blob; fileName: string }[] = [];

    const usedNames = new Set<string>();
    for (const file of files) {
      const url = URL.createObjectURL(file);
      try {
        const img = new Image();

        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error("Image load failed"));
          img.src = url;
        });

        const width = img.naturalWidth;
        const height = img.naturalHeight;
        if (!Number.isSafeInteger(width) || !Number.isSafeInteger(height) || width <= 0 || height <= 0 || width * height > 20_000_000) {
          throw new Error("Image dimensions must be valid and no larger than 20 megapixels");
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas context null");

        if (format === "jpeg") {
          // JPEG does not support transparency; use white instead of the canvas default black.
          ctx.fillStyle = "#fff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0);

        const mimeType = `image/${format}`;
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, mimeType, 0.9)
        );

        if (!blob) throw new Error("Canvas toBlob failed");
        // Browsers silently fall back to PNG when the requested encoder is unsupported.
        if (blob.type !== mimeType) throw new Error(`The ${format} image encoder is unavailable in this browser`);

        const baseName = file.name.substring(0, file.name.lastIndexOf(".")) || file.name;
<<<<<<< HEAD
        const duplicateCount = usedNames.get(baseName) ?? 0;
        usedNames.set(baseName, duplicateCount + 1);
        results.push({
          blob,
          fileName: `${baseName}${duplicateCount ? `_${duplicateCount + 1}` : ""}.${format === "jpeg" ? "jpg" : format}`
        });
=======
        let suffix = 1;
        let fileName = `${baseName}.${format}`;
        while (usedNames.has(fileName.toLocaleLowerCase())) {
          suffix += 1;
          fileName = `${baseName}_${suffix}.${format}`;
        }
        usedNames.add(fileName.toLocaleLowerCase());
        results.push({ blob, fileName });
>>>>>>> lane/fm-opt-a
      } catch (err) {
        console.error(`Error processing ${file.name}:`, err);
        throw new Error(`Failed to convert ${file.name}: ${err instanceof Error ? err.message : "unknown processing error"}`);
      } finally {
        URL.revokeObjectURL(url);
      }
    }

    if (results.length === 1) return results[0];
    const JSZip = (await import("jszip")).default;
    const zip = new JSZip();
    results.forEach(res => zip.file(res.fileName, res.blob));
    const zipBlob = await zip.generateAsync({ type: "blob" });
    return { blob: zipBlob, fileName: "converted_images.zip" };
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-indigo-700 dark:text-indigo-300">
          {t("tools.imageConverter.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.imageConverter.subtitle")}
        </p>
        <PrivacyBadge />
      </div>

      <fieldset className="mx-auto mb-8 flex max-w-4xl flex-wrap items-center justify-center gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
        <legend className="sr-only">{t("tools.imageConverter.formatLabel")}</legend>
        <span aria-hidden="true" className="font-bold text-gray-700 dark:text-gray-300">{t("tools.imageConverter.formatLabel")}:</span>
        <div className="flex flex-wrap gap-2">
          {(["webp", "jpeg", "png"] as const).map((format) => (
            <button
              key={format}
              type="button"
              aria-pressed={targetFormat === format}
              onClick={() => setTargetFormat(format)}
              className={`min-h-11 min-w-16 rounded-full px-4 py-2 text-sm font-bold uppercase transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 dark:focus-visible:ring-indigo-300 dark:focus-visible:ring-offset-gray-950 ${
                targetFormat === format
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                  : "bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800"
              }`}
            >
              {format}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mb-16">
        <FileUpload
          onProcess={handleProcess}
          acceptedTypes="image/jpeg,image/png,image/webp"
          label={t("tools.imageConverter.uploadLabel")}
          multiple={true}
          maxSizeMB={20}
        />
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Info className="w-4 h-4 text-indigo-500" />
          <p className="min-w-0 text-gray-600 dark:text-gray-400">Processing a large number of images may take a few moments.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.imageConverter.whyTitle")}</h2>
        <p>{t("tools.imageConverter.intro.p1")}</p>
        <p>{t("tools.imageConverter.intro.p2")}</p>

        <h3 className="text-2xl font-bold mt-10 mb-4">{t("tools.imageConverter.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="min-w-0 break-words text-gray-700 dark:text-gray-300">{t("tools.imageConverter.howTo.step1")}</p>
            </div>
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="min-w-0 break-words text-gray-700 dark:text-gray-300">{t("tools.imageConverter.howTo.step2")}</p>
            </div>
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="min-w-0 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.imageConverter.howTo.step3") }} />
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.imageConverter.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2 mb-2 font-bold text-indigo-600 dark:text-indigo-300">
                <CheckCircle2 className="w-5 h-5" /> <span>{t(`tools.imageConverter.features.item${i}Title`)}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t(`tools.imageConverter.features.item${i}Desc`)}</p>
            </div>
          ))}
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.imageConverter.privacy.title")}</h3>
        <p>{t("tools.imageConverter.privacy.desc")}</p>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-indigo-600 dark:text-indigo-300" />
          {t("tools.imageConverter.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <h4 className="font-bold text-lg mb-2">{t(`tools.imageConverter.faq.q${i}`)}</h4>
              <p className="text-gray-600 dark:text-gray-400">{t(`tools.imageConverter.faq.a${i}`)}</p>
            </div>
          ))}
        </div>

        <RelatedTools currentPath="/image-converter" />
      </div>
    </div>
  );
}
