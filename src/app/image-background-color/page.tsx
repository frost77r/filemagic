"use client";

import { useState, useRef, useEffect } from "react";
import { useI18n } from "@/lib/i18n/context";
import FileUpload from "@/components/FileUpload";
import { CheckCircle2, ShieldCheck, Zap, HelpCircle, ImageIcon, Maximize, FileStack, Images } from "lucide-react";
import Link from "next/link";

type ProcessingMode = "transparent" | "replace";
type OutputFormat = "image/png" | "image/jpeg";
const MAX_IMAGE_PIXELS = 20_000_000;

const COLORS = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Black", hex: "#000000" },
  { name: "Red", hex: "#FF0000" },
  { name: "Blue", hex: "#0000FF" },
  { name: "Green", hex: "#00FF00" },
];

function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 255, g: 255, b: 255 };
}

export default function ImageBackgroundColor() {
  const { t } = useI18n();
  const [file, setFile] = useState<File | null>(null);
  const [previewSrc, setPreviewSrc] = useState<string>("");
  const [loadError, setLoadError] = useState("");
  
  const [mode, setMode] = useState<ProcessingMode>("transparent");
  const [newColor, setNewColor] = useState<string>("#FFFFFF");
  const [originalColor, setOriginalColor] = useState<string>("#FFFFFF");
  const [tolerance, setTolerance] = useState<number>(10);
  const [outputFormat, setOutputFormat] = useState<OutputFormat>("image/png");

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const loadedFileRef = useRef<File | null>(null);
  const settingsRef = useRef({ mode, newColor, originalColor, tolerance });
  settingsRef.current = { mode, newColor, originalColor, tolerance };

  const handleFileSelect = (files: File[]) => {
    setLoadError("");
    if (files.length === 0) {
      loadedFileRef.current = null;
      setFile(null);
      setPreviewSrc("");
      imgRef.current = null;
      return;
    }
    const selectedFile = files[0];
    loadedFileRef.current = null;
    imgRef.current = null;
    setFile(selectedFile);
    const nextPreviewSrc = URL.createObjectURL(selectedFile);
    setPreviewSrc(nextPreviewSrc);

    if (selectedFile.type === "image/jpeg" && mode === "replace") {
      setOutputFormat("image/jpeg");
    } else {
      setOutputFormat("image/png");
    }
  };

  useEffect(() => {
    if (!previewSrc) return;

    const selectedFile = file;
    loadedFileRef.current = selectedFile;
    const img = new Image();
    img.onload = () => {
      if (loadedFileRef.current !== selectedFile) {
        URL.revokeObjectURL(previewSrc);
        return;
      }
      if (!img.naturalWidth || !img.naturalHeight || img.naturalWidth * img.naturalHeight > MAX_IMAGE_PIXELS) {
        loadedFileRef.current = null;
        imgRef.current = null;
        URL.revokeObjectURL(previewSrc);
        setPreviewSrc("");
        setFile(null);
        setLoadError("Image is empty or exceeds the 20-megapixel processing limit.");
        return;
      }
      imgRef.current = img;
      processPreview();
    };
    img.onerror = () => {
      if (loadedFileRef.current === selectedFile) {
        loadedFileRef.current = null;
        imgRef.current = null;
        URL.revokeObjectURL(previewSrc);
        setPreviewSrc("");
        setFile(null);
        setLoadError("The selected file could not be decoded as an image.");
      }
    };
    img.src = previewSrc;

    return () => {
      img.onload = null;
      img.onerror = null;
      URL.revokeObjectURL(previewSrc);
      if (imgRef.current === img) imgRef.current = null;
    };
  }, [previewSrc, file]);

  useEffect(() => {
    if (imgRef.current) {
      processPreview();
    }
  }, [mode, newColor, originalColor, tolerance]);

  const processPreview = () => {
    if (!imgRef.current || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const img = imgRef.current;
    const { mode, newColor, originalColor, tolerance } = settingsRef.current;
    canvas.width = img.width;
    canvas.height = img.height;

    if (mode === "transparent") {
      ctx.fillStyle = newColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    } else {
      ctx.drawImage(img, 0, 0);
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;

      const origRgb = hexToRgb(originalColor);
      const newRgb = hexToRgb(newColor);
      
      const threshSq = Math.pow((tolerance / 100) * 441.67, 2);

      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] === 0) continue;

        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        const distSq = Math.pow(r - origRgb.r, 2) + Math.pow(g - origRgb.g, 2) + Math.pow(b - origRgb.b, 2);

        if (distSq <= threshSq) {
          data[i] = newRgb.r;
          data[i + 1] = newRgb.g;
          data[i + 2] = newRgb.b;
          data[i + 3] = 255;
        }
      }
      ctx.putImageData(imgData, 0, 0);
    }
  };

  const handleProcess = async (files: File[]) => {
    return new Promise<{ blob: Blob; fileName: string }>((resolve, reject) => {
      const selectedFile = file;
      const selectedImage = imgRef.current;
      if (!canvasRef.current || !selectedFile || !selectedImage || loadedFileRef.current !== selectedFile) {
        return reject(new Error("Canvas or file not ready"));
      }

      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return reject(new Error("Canvas context is unavailable"));

      const { mode, newColor, originalColor, tolerance } = settingsRef.current;
      canvas.width = selectedImage.width;
      canvas.height = selectedImage.height;
      if (mode === "transparent") {
        ctx.fillStyle = newColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(selectedImage, 0, 0);
      } else {
        ctx.drawImage(selectedImage, 0, 0);
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imgData.data;
        const origRgb = hexToRgb(originalColor);
        const newRgb = hexToRgb(newColor);
        const threshSq = Math.pow((tolerance / 100) * 441.67, 2);
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] === 0) continue;
          const r = data[i], g = data[i + 1], b = data[i + 2];
          const distSq = Math.pow(r - origRgb.r, 2) + Math.pow(g - origRgb.g, 2) + Math.pow(b - origRgb.b, 2);
          if (distSq <= threshSq) {
            data[i] = newRgb.r;
            data[i + 1] = newRgb.g;
            data[i + 2] = newRgb.b;
            data[i + 3] = 255;
          }
        }
        ctx.putImageData(imgData, 0, 0);
      }

      canvas.toBlob((blob) => {
        if (!blob) return reject(new Error("Failed to generate image"));
        const extensionIndex = selectedFile.name.lastIndexOf(".");
        const originalName = extensionIndex > 0 ? selectedFile.name.slice(0, extensionIndex) : selectedFile.name;
        const ext = outputFormat === "image/jpeg" ? "jpg" : "png";
        resolve({ blob, fileName: `background_changed_${originalName}.${ext}` });
      }, outputFormat, 0.92);
    });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-blue-700 dark:text-blue-300">
          {t("tools.imageBackgroundColor.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.imageBackgroundColor.subtitle")}
        </p>
      </div>

      <div className="mb-16">
        {file && previewSrc && (
          <div className="max-w-4xl mx-auto mb-8 bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm transition-all">
            <div className="grid min-w-0 md:grid-cols-2 gap-8">
              {/* Preview Area */}
              <div className="flex min-w-0 flex-col items-center">
                <h3 className="text-xl font-bold mb-4">Preview</h3>
                <div className="w-full min-w-0 bg-gray-50 dark:bg-gray-900 rounded-xl overflow-hidden flex items-center justify-center border border-gray-200 dark:border-gray-700 min-h-[200px] sm:min-h-[300px]">
                  <canvas
                    ref={canvasRef}
                    aria-label="Processed image preview"
                    role="img"
                    className="min-w-0 max-w-full max-h-[400px] object-contain"
                  />
                </div>
              </div>

              {/* Settings Area */}
              <div className="min-w-0">
                <h3 className="text-xl font-bold mb-4">Settings</h3>
                
                {/* Mode Selection */}
                <div className="mb-6">
                  <label htmlFor="image-background-mode" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t("tools.imageBackgroundColor.modeLabel")}
                  </label>
                  <select
                    id="image-background-mode"
                    value={mode}
                    onChange={(e) => setMode(e.target.value as ProcessingMode)}
                    className="min-h-11 w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-950 transition-all text-gray-900 dark:text-white"
                  >
                    <option value="transparent">{t("tools.imageBackgroundColor.modeTransparent")}</option>
                    <option value="replace">{t("tools.imageBackgroundColor.modeReplace")}</option>
                  </select>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                    {mode === "transparent" ? t("tools.imageBackgroundColor.modeTransparentDesc") : t("tools.imageBackgroundColor.modeReplaceDesc")}
                  </p>
                </div>

                {/* Original Color (Only in Replace mode) */}
                {mode === "replace" && (
                  <fieldset className="mb-6 min-w-0 border-0 p-0">
                    <legend className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      {t("tools.imageBackgroundColor.originalColorLabel")}
                    </legend>
                    <div className="flex items-center gap-3">
                      <input 
                        type="color" 
                        value={originalColor} 
                        onChange={(e) => setOriginalColor(e.target.value)}
                      className="min-h-11 min-w-11 rounded cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-950"
                      aria-label={t("tools.imageBackgroundColor.originalColorLabel")}
                    />
                      <span className="text-sm font-mono uppercase text-gray-700 dark:text-gray-300">{originalColor}</span>
                    </div>
                  </fieldset>
                )}

                {/* Tolerance Slider (Only in Replace mode) */}
                {mode === "replace" && (
                  <div className="mb-6">
                    <label htmlFor="tolerance" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex justify-between">
                      <span>{t("tools.imageBackgroundColor.toleranceLabel")}</span>
                      <span aria-hidden="true">{tolerance}%</span>
                    </label>
                    <input
                      id="tolerance"
                      type="range"
                      aria-valuetext={`${tolerance}%`}
                      min="0" 
                      max="100" 
                      value={tolerance}
                      onChange={(e) => setTolerance(parseInt(e.target.value))}
                      className="min-h-11 w-full rounded-lg bg-gray-200 appearance-none cursor-pointer dark:bg-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-950"
                    />
                  </div>
                )}

                {/* New Color */}
                <fieldset className="mb-6 min-w-0 border-0 p-0">
                  <legend className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("tools.imageBackgroundColor.newColorLabel")}
                  </legend>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {COLORS.map((c) => (
                      <button
                        key={c.hex}
                        type="button"
                        aria-label={`Set background color to ${c.name}`}
                        aria-pressed={newColor === c.hex}
                        onClick={() => setNewColor(c.hex)}
                        className={`min-h-11 min-w-11 rounded-full border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-950 ${newColor === c.hex ? 'border-blue-500 scale-110' : 'border-gray-300 dark:border-gray-600'} transition-all`}
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      />
                    ))}
                    <input 
                      type="color" 
                      value={newColor} 
                      onChange={(e) => setNewColor(e.target.value)}
                      className="min-h-11 min-w-11 rounded cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-950"
                      title="Custom Color"
                      aria-label={t("tools.imageBackgroundColor.newColorLabel")}
                    />
                  </div>
                </fieldset>

                {/* Output Format */}
                <fieldset>
                  <legend className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("tools.imageBackgroundColor.outputFormatLabel")}
                  </legend>
                  <div className="flex flex-wrap gap-4">
                    <label className="flex min-h-11 items-center gap-2 cursor-pointer text-gray-900 dark:text-gray-300">
                      <input
                        type="radio"
                        name="format"
                        value="image/png"
                        checked={outputFormat === "image/png"}
                        onChange={() => setOutputFormat("image/png")}
                        className="size-4 shrink-0 accent-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-950"
                      />
                      <span>PNG</span>
                    </label>
                    <label className="flex min-h-11 items-center gap-2 cursor-pointer text-gray-900 dark:text-gray-300">
                      <input
                        type="radio"
                        name="format"
                        value="image/jpeg"
                        checked={outputFormat === "image/jpeg"}
                        onChange={() => setOutputFormat("image/jpeg")}
                        className="size-4 shrink-0 accent-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 dark:focus-visible:ring-blue-300 dark:focus-visible:ring-offset-gray-950"
                      />
                      <span>JPG</span>
                    </label>
                  </div>
                </fieldset>

              </div>
            </div>
          </div>
        )}

        <FileUpload
          onProcess={handleProcess}
          onFileSelect={handleFileSelect}
          acceptedTypes="image/jpeg,image/png,image/webp"
          label={t("tools.imageBackgroundColor.uploadLabel")}
          multiple={false}
          maxSizeMB={10}
        />
        {loadError && <p role="alert" className="mx-auto mt-3 max-w-2xl text-center text-sm text-red-600">{loadError}</p>}
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.imageBackgroundColor.whyTitle")}</h2>
        <p>
          {t("tools.imageBackgroundColor.intro.p1")}
        </p>
        <p>
          {t("tools.imageBackgroundColor.intro.p2")}
        </p>

        <h3 className="text-2xl font-bold mt-10 mb-4">{t("tools.imageBackgroundColor.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <div className="space-y-4">
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.imageBackgroundColor.howTo.step1") }} />
            </div>
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.imageBackgroundColor.howTo.step2") }} />
            </div>
            <div className="flex min-w-0 gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="min-w-0 flex-1 break-words text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.imageBackgroundColor.howTo.step3") }} />
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.imageBackgroundColor.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600 dark:text-blue-300">
              <ShieldCheck className="w-5 h-5" /> <span>{t("tools.imageBackgroundColor.features.item1Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.imageBackgroundColor.features.item1Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600 dark:text-blue-300">
              <CheckCircle2 className="w-5 h-5" /> <span>{t("tools.imageBackgroundColor.features.item2Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.imageBackgroundColor.features.item2Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600 dark:text-blue-300">
              <Zap className="w-5 h-5" /> <span>{t("tools.imageBackgroundColor.features.item3Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.imageBackgroundColor.features.item3Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600 dark:text-blue-300">
              <ImageIcon className="w-5 h-5" /> <span>{t("tools.imageBackgroundColor.features.item4Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.imageBackgroundColor.features.item4Desc")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.imageBackgroundColor.privacy.title")}</h3>
        <p>
          {t("tools.imageBackgroundColor.privacy.desc")}
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-blue-600 dark:text-blue-300" />
          {t("tools.imageBackgroundColor.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.imageBackgroundColor.faq.q1")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.imageBackgroundColor.faq.a1")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.imageBackgroundColor.faq.q2")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.imageBackgroundColor.faq.a2")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.imageBackgroundColor.faq.q3")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.imageBackgroundColor.faq.a3")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.imageBackgroundColor.faq.q4")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.imageBackgroundColor.faq.a4")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.imageBackgroundColor.faq.q5")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.imageBackgroundColor.faq.a5")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">{t("tools.imageBackgroundColor.exploreMore")}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
          <Link href="/image-compressor" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <Zap className="w-6 h-6 text-orange-500" />
            <span className="font-medium">{t("footer.compressImage")}</span>
          </Link>
          <Link href="/image-resizer" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <Maximize className="w-6 h-6 text-purple-500" />
            <span className="font-medium">{t("footer.resizeImage")}</span>
          </Link>
          <Link href="/images-to-pdf" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <Images className="w-6 h-6 text-indigo-500" />
            <span className="font-medium">{t("footer.imagesToPdf")}</span>
          </Link>
          <Link href="/jpg-to-pdf" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <ImageIcon className="w-6 h-6 text-purple-500" />
            <span className="font-medium">{t("footer.jpgToPdf")}</span>
          </Link>
          <Link href="/pdf-merge" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <FileStack className="w-6 h-6 text-orange-500" />
            <span className="font-medium">{t("footer.mergePdf")}</span>
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
