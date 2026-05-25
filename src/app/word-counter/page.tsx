"use client";

import { useState, useMemo } from "react";
import { useI18n } from "@/lib/i18n/context";
import FileUpload from "@/components/FileUpload";
import { FileText, Type, ShieldCheck, Zap, HelpCircle, FileStack, Download, Globe, Info, Hash, Clock, AlignLeft, BarChart3, Trash2, FileJson, CaseSensitive, Palette, Binary } from "lucide-react";
import Link from "next/link";

export default function WordCounter() {
  const { t } = useI18n();
  const [textInput, setTextInput] = useState<string>("");

  const handleProcess = async (files: File[]) => {
    const file = files[0];
    const text = await file.text();
    setTextInput(text);
    return {
      blob: new Blob([text], { type: "text/plain" }),
      fileName: file.name,
    };
  };

  const stats = useMemo(() => {
    const text = textInput.trim();
    if (!text) {
      return {
        words: 0,
        charsWithSpaces: 0,
        charsWithoutSpaces: 0,
        sentences: 0,
        paragraphs: 0,
        readingTime: 0
      };
    }

    const words = text.split(/\s+/).filter(word => word.length > 0).length;
    const charsWithSpaces = textInput.length;
    const charsWithoutSpaces = textInput.replace(/\s/g, "").length;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
    const paragraphs = textInput.split(/\n+/).filter(p => p.trim().length > 0).length;
    
    // Average reading speed: 200-250 words per minute
    const readingTime = Math.ceil(words / 225);

    return { words, charsWithSpaces, charsWithoutSpaces, sentences, paragraphs, readingTime };
  }, [textInput]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
          {t("tools.wordCounter.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          {t("tools.wordCounter.subtitle")}
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mb-16">
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Type className="w-5 h-5 text-blue-500" />
              Writing Editor
            </h2>
            <button 
              onClick={() => setTextInput("")}
              className="text-red-500 hover:text-red-600 flex items-center gap-1 text-sm font-medium transition-colors"
            >
              <Trash2 className="w-4 h-4" /> Clear All
            </button>
          </div>
          <textarea
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder={t("tools.wordCounter.textPlaceholder")}
            className="w-full h-[500px] p-8 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-inner leading-relaxed"
          />
        </div>

        <div className="flex flex-col gap-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-500" />
            Statistics
          </h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm text-center">
              <p className="text-3xl font-bold text-blue-600 mb-1">{stats.words}</p>
              <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">{t("tools.wordCounter.wordCount")}</p>
            </div>
            <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm text-center">
              <p className="text-3xl font-bold text-blue-600 mb-1">{stats.charsWithSpaces}</p>
              <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">{t("tools.wordCounter.charCount")}</p>
            </div>
            <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm text-center">
              <p className="text-3xl font-bold text-blue-600 mb-1">{stats.sentences}</p>
              <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">{t("tools.wordCounter.sentenceCount")}</p>
            </div>
            <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm text-center">
              <p className="text-3xl font-bold text-blue-600 mb-1">{stats.paragraphs}</p>
              <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">{t("tools.wordCounter.paragraphCount")}</p>
            </div>
          </div>

          <div className="bg-blue-600 text-white p-6 rounded-3xl shadow-lg shadow-blue-500/20">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-6 h-6" />
              <h3 className="font-bold text-lg">{t("tools.wordCounter.readingTime")}</h3>
            </div>
            <p className="text-4xl font-black mb-1">~{stats.readingTime} {t("tools.wordCounter.readingTimeShort")}</p>
            <p className="text-blue-100 text-sm">Estimated at 225 words per minute</p>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-lg flex items-center gap-2 mt-4">
              <Hash className="w-5 h-5 text-blue-500" />
              Detailed Breakdown
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
                <span className="text-gray-500">Characters (no spaces)</span>
                <span className="font-bold">{stats.charsWithoutSpaces}</span>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-500" />
              Upload Document
            </h2>
            <FileUpload 
              onProcess={handleProcess}
              acceptedTypes=".txt" 
              label="Analyze text from .txt file"
              multiple={false}
              maxSizeMB={2}
            />
          </div>
        </div>
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">{t("tools.wordCounter.whyTitle")}</h2>
        <p>
          {t("tools.wordCounter.intro.p1")}
        </p>
        <p>
          {t("tools.wordCounter.intro.p2")}
        </p>

        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 my-8 rounded-r-xl">
          <p className="text-sm text-blue-800 dark:text-blue-200 m-0">
            <strong>Writing Fact:</strong> Most high-converting landing pages keep their word count between 300 and 600 words. Use our analyzer to hit that "sweet spot" every time.
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 text-blue-600">{t("tools.wordCounter.howTo.title")}</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.wordCounter.howTo.step1") }} />
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.wordCounter.howTo.step2") }} />
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: t("tools.wordCounter.howTo.step3") }} />
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.wordCounter.features.title")}</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
              <Type className="w-5 h-5" /> <span>{t("tools.wordCounter.features.item1Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.wordCounter.features.item1Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
              <Clock className="w-5 h-5" /> <span>{t("tools.wordCounter.features.item2Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.wordCounter.features.item2Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
              <AlignLeft className="w-5 h-5" /> <span>{t("tools.wordCounter.features.item3Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.wordCounter.features.item3Desc")}</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
              <ShieldCheck className="w-5 h-5" /> <span>{t("tools.wordCounter.features.item4Title")}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t("tools.wordCounter.features.item4Desc")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.wordCounter.whyUseTitle")}</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li dangerouslySetInnerHTML={{ __html: t("tools.wordCounter.whyUseItems.0") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.wordCounter.whyUseItems.1") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.wordCounter.whyUseItems.2") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.wordCounter.whyUseItems.3") }} />
          <li dangerouslySetInnerHTML={{ __html: t("tools.wordCounter.whyUseItems.4") }} />
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-4">{t("tools.wordCounter.privacy.title")}</h3>
        <p>
          {t("tools.wordCounter.privacy.desc")}
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-blue-600" />
          {t("tools.wordCounter.faq.title")}
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.wordCounter.faq.q1")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.wordCounter.faq.a1")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.wordCounter.faq.q2")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.wordCounter.faq.a2")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.wordCounter.faq.q3")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.wordCounter.faq.a3")}</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">{t("tools.wordCounter.faq.q4")}</h4>
            <p className="text-gray-600 dark:text-gray-400">{t("tools.wordCounter.faq.a4")}</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">{t("tools.wordCounter.exploreMore")}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
          <Link href="/json-formatter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <FileJson className="w-6 h-6 text-yellow-500" />
            <span className="font-medium">{t("footer.jsonFormatter")}</span>
          </Link>
          <Link href="/docx-to-html" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <FileText className="w-6 h-6 text-red-500" />
            <span className="font-medium">{t("footer.docxToHtml")}</span>
          </Link>
          <Link href="/text-case-converter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <CaseSensitive className="w-6 h-6 text-cyan-500" />
            <span className="font-medium">{t("footer.textCaseConverter")}</span>
          </Link>
          <Link href="/color-converter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <Palette className="w-6 h-6 text-pink-500" />
            <span className="font-medium">{t("footer.colorConverter")}</span>
          </Link>
          <Link href="/base64-converter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <Binary className="w-6 h-6 text-emerald-500" />
            <span className="font-medium">{t("footer.base64Converter")}</span>
          </Link>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}

