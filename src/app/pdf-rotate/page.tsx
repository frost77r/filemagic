"use client";

import { useI18n } from "@/lib/i18n/context";
import { useState } from "react";
import FileUpload from "@/components/FileUpload";
import { RotateCw, CheckCircle2, ShieldCheck, Zap, HelpCircle, FileStack, Scissors, Trash2 } from "lucide-react";
import Link from "next/link";
import { PDFDocument, degrees } from "pdf-lib";

export default function PdfRotate() {
  const { t } = useI18n();
  const [rotation, setRotation] = useState<number>(90);

  const handleProcess = async (files: File[]) => {
    const file = files[0];
    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    const pages = pdfDoc.getPages();

    pages.forEach((page) => {
      const currentRotation = page.getRotation().angle;
      page.setRotation(degrees(currentRotation + rotation));
    });

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
    return { blob, fileName: `rotated_${file.name}` };
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-green-600 to-green-400 bg-clip-text text-transparent">
          {t("tools.pdfRotate.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.pdfRotate.subtitle")}
        </p>
      </div>

      <div className="max-w-2xl mx-auto mb-8 text-center">
        <p className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
          {t("tools.pdfRotate.angleLabel")}
        </p>
        <div className="flex justify-center gap-4">
          {[90, 180, 270].map((deg) => (
            <button
              key={deg}
              onClick={() => setRotation(deg)}
              className={`px-6 py-3 rounded-xl font-bold transition-all ${
                rotation === deg
                ? "bg-green-600 text-white shadow-lg shadow-green-500/30 scale-105"
                : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200"
              }`}
            >
              {deg}°
            </button>
          ))}
        </div>
      </div>

      <div className="mb-16">
        <FileUpload
          onProcess={handleProcess}
          acceptedTypes="application/pdf"
          label={t("tools.pdfRotate.uploadLabel")}
          multiple={false}
          maxSizeMB={20}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.pdfRotate.whyTitle")}</h2>
        <p>
          {t("tools.pdfRotate.intro.p1")}
        </p>
        <p>
          {t("tools.pdfRotate.intro.p2")}
        </p>
        <p>
          {t("tools.pdfRotate.intro.p3")}
        </p>

        <h3 className="text-2xl font-bold mt-10 mb-4">{t("tools.pdfRotate.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfRotate.howTo.step1") }} />
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfRotate.howTo.step2") }} />
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.pdfRotate.howTo.step3") }} />
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfRotate.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <CheckCircle2 className="w-5 h-5" /> <span>{t("tools.pdfRotate.features.item1Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfRotate.features.item1Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <Zap className="w-5 h-5" /> <span>{t("tools.pdfRotate.features.item2Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfRotate.features.item2Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <ShieldCheck className="w-5 h-5" /> <span>{t("tools.pdfRotate.features.item3Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfRotate.features.item3Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <RotateCw className="w-5 h-5" /> <span>{t("tools.pdfRotate.features.item4Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.pdfRotate.features.item4Desc")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfRotate.privacy.title")}</h3>
        <p>
          {t("tools.pdfRotate.privacy.desc")}
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.pdfRotate.useCases.title")}</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfRotate.useCases.item1") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfRotate.useCases.item2") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfRotate.useCases.item3") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfRotate.useCases.item4") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.pdfRotate.useCases.item5") }} />
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-green-600" />
          {t("tools.pdfRotate.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfRotate.faq.q1")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfRotate.faq.a1")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfRotate.faq.q2")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfRotate.faq.a2")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfRotate.faq.q3")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfRotate.faq.a3")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfRotate.faq.q4")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfRotate.faq.a4")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.pdfRotate.faq.q5")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.pdfRotate.faq.a5")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">{t("tools.pdfRotate.exploreMore")}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose max-w-2xl">
          <Link href="/pdf-merge" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors">
            <FileStack className="w-6 h-6 text-orange-500" />
            <span className="font-medium">{t("tools.pdfRotate.explorePdfMerge")}</span>
          </Link>
          <Link href="/pdf-split" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors">
            <Scissors className="w-6 h-6 text-blue-500" />
            <span className="font-medium">{t("tools.pdfRotate.explorePdfSplit")}</span>
          </Link>
          <Link href="/pdf-remove-pages" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors">
            <Trash2 className="w-6 h-6 text-red-500" />
            <span className="font-medium">{t("tools.pdfRotate.explorePdfRemovePages")}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
