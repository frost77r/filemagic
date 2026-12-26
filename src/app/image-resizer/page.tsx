"use client";

import { useState, useRef } from "react";
import FileUpload from "@/components/FileUpload";
import { Maximize, ShieldCheck, Zap, HelpCircle, FileStack, Scissors, Download, Scan, Layout as LayoutIcon, Info, Image as ImageIcon, Images } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";

export default function ImageResizer() {
  const { t } = useI18n();
  const MAX_IMAGE_PIXELS = 20_000_000;
  const [dimensionError, setDimensionError] = useState("");
  const [width, setWidth] = useState<number>(1080);
  const [height, setHeight] = useState<number>(1080);
  const [lockAspectRatio, setLockAspectRatio] = useState<boolean>(true);
  const [originalAspect, setOriginalAspect] = useState<number>(1);
  const [resizingInfo, setResizingInfo] = useState<string>("");
  const [dimensionsReady, setDimensionsReady] = useState(true);
  const selectionId = useRef(0);

  const handleProcess = async (files: File[]) => {
    const file = files[0];
    if (!dimensionsReady) {
      throw new Error("Please wait for the selected image dimensions to finish loading, then try again.");
    }
    if (!file || !Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1) {
      throw new Error("Width and height must be positive whole numbers.");
    }
    if (width * height > MAX_IMAGE_PIXELS) {
      throw new Error("Output dimensions exceed the 20-megapixel processing limit.");
    }
    if (dimensionError) {
      throw new Error(dimensionError);
    }
    return new Promise<{ blob: Blob; fileName: string }>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          if (!img.naturalWidth || !img.naturalHeight || img.naturalWidth * img.naturalHeight > MAX_IMAGE_PIXELS) {
            reject(new Error("The selected image is empty or exceeds the 20-megapixel processing limit."));
            return;
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            reject(new Error("Failed to get canvas context"));
            return;
          }

          ctx.drawImage(img, 0, 0, width, height);
          canvas.toBlob((blob) => {
            if (!blob) {
              reject(new Error("Failed to create blob"));
              return;
            }
            const extension = blob.type === "image/jpeg" ? "jpg" : blob.type === "image/webp" ? "webp" : blob.type === "image/png" ? "png" : null;
            if (!extension) {
              reject(new Error("The browser returned an unsupported image format."));
              return;
            }
            setResizingInfo(`Resized from ${img.naturalWidth}x${img.naturalHeight} to ${width}x${height}`);
            const baseName = file.name.replace(/\.[^.]*$/, "") || file.name;
            resolve({
              blob,
              fileName: `resized_${baseName}.${extension}`,
            });
          }, file.type);
        };
        img.onerror = () => reject(new Error("Failed to load image"));
        img.src = e.target?.result as string;
      };
      reader.onerror = () => reject(new Error("Failed to read file"));
      reader.readAsDataURL(file);
    });
  };

  const handleWidthChange = (val: number) => {
    setWidth(val);
    if (lockAspectRatio) {
      setHeight(Math.round(val / originalAspect));
    }
  };

  const handleHeightChange = (val: number) => {
    setHeight(val);
    if (lockAspectRatio) {
      setWidth(Math.round(val * originalAspect));
    }
  };

  const handleFileSelect = (files: File[]) => {
    const currentSelection = ++selectionId.current;
    setResizingInfo("");
    setDimensionError("");
    if (files.length > 0) {
      setDimensionsReady(false);
      setWidth(0);
      setHeight(0);
      const file = files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        if (currentSelection !== selectionId.current) return;
        const img = new Image();
        img.onload = () => {
          if (currentSelection !== selectionId.current) return;
          if (!img.naturalWidth || !img.naturalHeight || img.naturalWidth * img.naturalHeight > MAX_IMAGE_PIXELS) {
            setWidth(0);
            setHeight(0);
            setOriginalAspect(1);
            setDimensionError("The selected image is empty or exceeds the 20-megapixel processing limit.");
            setDimensionsReady(false);
            return;
          }
          setWidth(img.width);
          setHeight(img.height);
          setOriginalAspect(img.width / img.height);
          setDimensionError("");
          setDimensionsReady(true);
        };
        img.onerror = () => {
          if (currentSelection === selectionId.current) {
            setWidth(0);
            setHeight(0);
            setOriginalAspect(1);
            setDimensionError("The selected file could not be decoded as an image.");
            setDimensionsReady(false);
          }
        };
        img.src = e.target?.result as string;
      };
      reader.onerror = () => {
        if (currentSelection === selectionId.current) {
          setWidth(0);
          setHeight(0);
          setOriginalAspect(1);
          setDimensionError("The selected image could not be read. Please choose the file again.");
          setDimensionsReady(false);
        }
      };
      reader.readAsDataURL(file);
    } else {
      setDimensionsReady(true);
      setDimensionError("");
      setWidth(1080);
      setHeight(1080);
      setOriginalAspect(1);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-purple-700 dark:text-purple-300">
          {t("tools.resizeImage.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.resizeImage.subtitle")}
        </p>
      </div>

      <div className="max-w-2xl mx-auto mb-8 bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-end">
          <div>
            <label htmlFor="resize-width" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t("tools.resizeImage.widthLabel")}</label>
            <input
              id="resize-width"
              type="number"
              aria-describedby="resize-dimension-tip"
              value={width}
              onChange={(e) => handleWidthChange(e.target.value === "" ? 0 : Number(e.target.value))}
              className="min-w-0 min-h-11 w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 dark:focus-visible:ring-purple-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 transition-all"
            />
          </div>
          <div>
            <label htmlFor="resize-height" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t("tools.resizeImage.heightLabel")}</label>
            <input
              id="resize-height"
              type="number"
              aria-describedby="resize-dimension-tip"
              value={height}
              onChange={(e) => handleHeightChange(e.target.value === "" ? 0 : Number(e.target.value))}
              className="min-w-0 min-h-11 w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 dark:focus-visible:ring-purple-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 transition-all"
            />
          </div>
        </div>
        <div className="mt-4 flex min-h-11 items-center gap-2">
          <input
            type="checkbox"
            id="aspectRatio"
            checked={lockAspectRatio}
            onChange={(e) => setLockAspectRatio(e.target.checked)}
            className="w-5 h-5 shrink-0 rounded text-purple-600 dark:text-purple-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 dark:focus-visible:ring-purple-300 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900"
          />
          <label htmlFor="aspectRatio" className="flex min-h-11 cursor-pointer items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
            <Scan className="w-4 h-4" /> {t("tools.resizeImage.keepAspectRatio")}
          </label>
        </div>
        <p id="resize-dimension-tip" className="mt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
          {t("tools.resizeImage.dimensionTip")}
        </p>
        {dimensionError && <p role="alert" className="mt-3 text-sm text-red-600">{dimensionError}</p>}
      </div>

      <div className="mb-16">
        <FileUpload
          onProcess={handleProcess}
          onFileSelect={handleFileSelect}
          acceptedTypes="image/jpeg,image/png,image/webp"
          label={t("tools.resizeImage.uploadLabel")}
          multiple={false}
          maxSizeMB={20}
          successMessage={resizingInfo}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.resizeImage.whyTitle")}</h2>
        <p>{t("tools.resizeImage.intro.p1")}</p>
        <p>{t("tools.resizeImage.intro.p2")}</p>

        <h3 className="text-2xl font-bold mt-10 mb-4 text-purple-600 dark:text-purple-300">{t("tools.resizeImage.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="min-w-0 flex-1 text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.resizeImage.howTo.step1") }} />
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="min-w-0 flex-1 text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.resizeImage.howTo.step2") }} />
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="min-w-0 flex-1 text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.resizeImage.howTo.step3") }} />
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.resizeImage.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-purple-600 dark:text-purple-300">
              <Maximize className="w-5 h-5" /> <span>{t("tools.resizeImage.features.item1Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.resizeImage.features.item1Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-purple-600 dark:text-purple-300">
              <Scan className="w-5 h-5" /> <span>{t("tools.resizeImage.features.item2Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.resizeImage.features.item2Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-purple-600 dark:text-purple-300">
              <ShieldCheck className="w-5 h-5" /> <span>{t("tools.resizeImage.features.item3Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.resizeImage.features.item3Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-purple-600 dark:text-purple-300">
              <LayoutIcon className="w-5 h-5" /> <span>{t("tools.resizeImage.features.item4Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.resizeImage.features.item4Desc")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.resizeImage.importanceTitle")}</h3>
        <p>
          Using the wrong image size can have several negative impacts:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li dangerouslySetInnerHTML={{ __html: t("tools.resizeImage.importanceItems.0") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.resizeImage.importanceItems.1") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.resizeImage.importanceItems.2") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.resizeImage.importanceItems.3") }} />
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-4 flex items-center gap-2">
          <Info className="w-7 h-7 text-purple-600 dark:text-purple-300" />
          {t("tools.resizeImage.privacy.title")}
        </h3>

        <p>{t("tools.resizeImage.privacy.desc")}</p>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-purple-600 dark:text-purple-300" />
          {t("tools.resizeImage.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.resizeImage.faq.q1")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.resizeImage.faq.a1")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.resizeImage.faq.q2")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.resizeImage.faq.a2")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.resizeImage.faq.q3")}</h4>
            <p className="text-gray-600 dark:text-gray-400">
              {t("tools.resizeImage.faq.a3")}
              {" "}For even more reduction, use our{" "}
              <Link href="/image-compressor" className="text-purple-600 dark:text-purple-300 hover:underline">{t("nav.compressImage")}</Link>.
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.resizeImage.faq.q4")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.resizeImage.faq.a4")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">{t("tools.resizeImage.exploreMore")}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
          <Link href="/image-compressor" className="min-h-11 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-purple-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <Zap className="w-6 h-6 text-orange-500" />
            <span className="min-w-0 break-words font-medium">{t("footer.compressImage")}</span>
          </Link>
          <Link href="/image-background-color" className="min-h-11 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-purple-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <ImageIcon className="w-6 h-6 text-blue-500" />
            <span className="min-w-0 break-words font-medium">{t("footer.imageBackgroundColor")}</span>
          </Link>
          <Link href="/images-to-pdf" className="min-h-11 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-purple-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <Images className="w-6 h-6 text-indigo-500" />
            <span className="min-w-0 break-words font-medium">{t("footer.imagesToPdf")}</span>
          </Link>
          <Link href="/jpg-to-pdf" className="min-h-11 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-purple-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <ImageIcon className="w-6 h-6 text-purple-500" />
            <span className="min-w-0 break-words font-medium">{t("footer.jpgToPdf")}</span>
          </Link>
          <Link href="/pdf-merge" className="min-h-11 p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-purple-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950">
            <FileStack className="w-6 h-6 text-orange-500" />
            <span className="min-w-0 break-words font-medium">{t("footer.mergePdf")}</span>
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
