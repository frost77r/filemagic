"use client";

import FileUpload from "@/components/FileUpload";
import { ShieldOff, CheckCircle2, ShieldCheck, HelpCircle, Info, CameraOff } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import RelatedTools from "@/components/RelatedTools";
import PrivacyBadge from "@/components/PrivacyBadge";

export default function RemoveExif() {
  const { t } = useI18n();

  const handleProcess = async (files: File[]) => {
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
          throw new Error("Image dimensions are invalid or exceed the 20 megapixel limit.");
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas context null");
        ctx.drawImage(img, 0, 0);

        const mimeType = ["image/jpeg", "image/png", "image/webp"].includes(file.type) ? file.type : "image/jpeg";
        const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, mimeType, 0.95));
        if (!blob) throw new Error("Canvas toBlob failed");

        const baseName = file.name.substring(0, file.name.lastIndexOf(".")) || file.name;
        const ext = mimeType.split("/")[1].replace("jpeg", "jpg");
        const stem = `${baseName}_cleaned`;
        let fileName = `${stem}.${ext}`;
        let duplicateCount = 2;
        while (usedNames.has(fileName)) {
          fileName = `${stem}_${duplicateCount}.${ext}`;
          duplicateCount += 1;
        }
        usedNames.add(fileName);
        results.push({ blob, fileName });
      } catch (err) {
        console.error(`Error processing ${file.name}:`, err);
        throw new Error(`Failed to clean ${file.name}`);
      } finally {
        URL.revokeObjectURL(url);
      }
    }

    if (results.length === 1) return results[0];
    const JSZip = (await import("jszip")).default;
    const zip = new JSZip();
    results.forEach((res) => zip.file(res.fileName, res.blob));
    const zipBlob = await zip.generateAsync({ type: "blob" });
    return { blob: zipBlob, fileName: "cleaned_images.zip" };
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-rose-700 dark:text-rose-300">
          {t("tools.removeExif.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.removeExif.subtitle")}
        </p>
        <PrivacyBadge />
      </div>

      <div className="mb-16">
        <FileUpload
          onProcess={handleProcess}
          acceptedTypes="image/jpeg,image/png,image/webp"
          label={t("tools.removeExif.uploadLabel")}
          multiple={true}
          maxSizeMB={20}
        />
        <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-400 text-center">
          <CameraOff className="w-4 h-4 text-rose-500" />
          <p>This tool strips GPS, camera model, and other sensitive metadata.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.removeExif.whyTitle")}</h2>
        <p>{t("tools.removeExif.intro.p1")}</p>
        <p>{t("tools.removeExif.intro.p2")}</p>

        <h3 className="text-2xl font-bold mt-10 mb-4">{t("tools.removeExif.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300">{t("tools.removeExif.howTo.step1")}</p>
            </div>
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300">{t("tools.removeExif.howTo.step2")}</p>
            </div>
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.removeExif.howTo.step3") }} />
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.removeExif.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2 mb-2 font-bold text-rose-600 dark:text-rose-300">
                <CheckCircle2 className="w-5 h-5" /> <span>{t(`tools.removeExif.features.item${i}Title`)}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t(`tools.removeExif.features.item${i}Desc`)}</p>
            </div>
          ))}
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.removeExif.privacy.title")}</h3>
        <p>{t("tools.removeExif.privacy.desc")}</p>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-rose-600" />
          {t("tools.removeExif.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <h4 className="font-bold text-lg mb-2">{t(`tools.removeExif.faq.q${i}`)}</h4>
              <p className="text-gray-600 dark:text-gray-400">{t(`tools.removeExif.faq.a${i}`)}</p>
            </div>
          ))}
        </div>

        <RelatedTools currentPath="/remove-exif" />
      </div>
    </div>
  );
}
