"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { User,
  FileStack, Scissors, Image as ImageIcon, ShieldCheck, Zap,
  ArrowRight, HelpCircle, Table, FileSpreadsheet, FileJson,
  Type, Maximize, Code, RotateCw, Trash2, Images, Search,
  Palette, Binary, Globe, Clock, Fingerprint, CaseSensitive, ArrowRightLeft, Layers,
  QrCode, Hash, KeyRound, Braces, CalendarClock, Calculator, Link as LinkIcon, Smile,
  FileCode2, FileText, Radio, Network, FileImage
} from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import SchemaOrg from "@/components/SchemaOrg";

export default function Home() {
  const { t, dict, locale } = useI18n();
  const [searchQuery, setSearchQuery] = useState("");

  const allCategories = useMemo(() => [
    {
      id: "pdf-tools",
      title: t("home.categories.pdfTools"),
        desc: t("home.categories.pdfToolsDesc"),
      tools: [
        { name: t("home.tools.mergePdf"), desc: t("home.tools.mergePdfDesc"), href: "/pdf-merge", icon: <FileStack className="w-6 h-6 text-orange-500" />, color: "bg-orange-50", popular: true },
        { name: t("home.tools.splitPdf"), desc: t("home.tools.splitPdfDesc"), href: "/pdf-split", icon: <Scissors className="w-6 h-6 text-red-500" />, color: "bg-red-50" },
        { name: t("home.tools.removePages"), desc: t("home.tools.removePagesDesc"), href: "/pdf-remove-pages", icon: <Trash2 className="w-6 h-6 text-red-600" />, color: "bg-red-50", popular: true },
        { name: t("home.tools.rotatePdf"), desc: t("home.tools.rotatePdfDesc"), href: "/pdf-rotate", icon: <RotateCw className="w-6 h-6 text-green-600" />, color: "bg-green-50" },
        { name: t("home.tools.jpgToPdf"), desc: t("home.tools.jpgToPdfDesc"), href: "/jpg-to-pdf", icon: <ImageIcon className="w-6 h-6 text-purple-500" />, color: "bg-purple-50" },
        { name: t("home.tools.imagesToPdf"), desc: t("home.tools.imagesToPdfDesc"), href: "/images-to-pdf", icon: <Images className="w-6 h-6 text-indigo-500" />, color: "bg-indigo-50", popular: true },
        { name: t("home.tools.pdfReorder"), desc: t("home.tools.pdfReorderDesc"), href: "/pdf-reorder", icon: <Layers className="w-6 h-6 text-teal-500" />, color: "bg-teal-50" },
        { name: t("home.tools.pdfToImages"), desc: t("home.tools.pdfToImagesDesc"), href: "/pdf-to-images", icon: <ImageIcon className="w-6 h-6 text-cyan-500" />, color: "bg-cyan-50" },
      ]
    },
    {
      id: "image-tools",
      title: t("home.categories.imageTools"),
        desc: t("home.categories.imageToolsDesc"),
      tools: [
        { name: t("home.tools.compressImage"), desc: t("home.tools.compressImageDesc"), href: "/image-compressor", icon: <Zap className="w-6 h-6 text-orange-500" />, color: "bg-orange-50", popular: true },
        { name: t("home.tools.resizeImage"), desc: t("home.tools.resizeImageDesc"), href: "/image-resizer", icon: <Maximize className="w-6 h-6 text-purple-500" />, color: "bg-purple-50" },
        { name: t("home.tools.imageBackgroundColor"), desc: t("home.tools.imageBackgroundColorDesc"), href: "/image-background-color", icon: <ImageIcon className="w-6 h-6 text-blue-500" />, color: "bg-blue-50" },
        { name: t("home.tools.imageConverter"), desc: t("home.tools.imageConverterDesc"), href: "/image-converter", icon: <ArrowRightLeft className="w-6 h-6 text-lime-500" />, color: "bg-lime-50" },
        { name: t("home.tools.removeExif"), desc: t("home.tools.removeExifDesc"), href: "/remove-exif", icon: <ShieldCheck className="w-6 h-6 text-slate-500" />, color: "bg-slate-50" },
      ]
    },
    {
      id: "data-tools",
      title: t("home.categories.dataTools"),
        desc: t("home.categories.dataToolsDesc"),
      tools: [
        { name: t("home.tools.docxToHtml"), desc: t("home.tools.docxToHtmlDesc"), href: "/docx-to-html", icon: <Code className="w-6 h-6 text-red-500" />, color: "bg-red-50" },
        { name: t("home.tools.excelToCsv"), desc: t("home.tools.excelToCsvDesc"), href: "/excel-to-csv", icon: <Table className="w-6 h-6 text-green-600" />, color: "bg-green-50" },
        { name: t("home.tools.csvToExcel"), desc: t("home.tools.csvToExcelDesc"), href: "/csv-to-excel", icon: <FileSpreadsheet className="w-6 h-6 text-green-500" />, color: "bg-green-50" },
      ]
    },
    {
      id: "developer-tools",
      title: t("home.categories.developerTools"),
      desc: t("home.categories.developerToolsDesc"),
      tools: [
        { name: t("home.tools.qrCodeGenerator"), desc: t("home.tools.qrCodeGeneratorDesc"), href: "/qr-code-generator", icon: <QrCode className="w-6 h-6 text-blue-500" />, color: "bg-blue-50" },
        { name: t("home.tools.fileHashChecker"), desc: t("home.tools.fileHashCheckerDesc"), href: "/file-hash-checker", icon: <Hash className="w-6 h-6 text-emerald-500" />, color: "bg-emerald-50" },
        { name: t("home.tools.passwordGenerator"), desc: t("home.tools.passwordGeneratorDesc"), href: "/password-generator", icon: <KeyRound className="w-6 h-6 text-violet-500" />, color: "bg-violet-50" },
        { name: t("home.tools.jwtDecoder"), desc: t("home.tools.jwtDecoderDesc"), href: "/jwt-decoder", icon: <Braces className="w-6 h-6 text-amber-500" />, color: "bg-amber-50" },
        { name: t("home.tools.crontabGenerator"), desc: t("home.tools.crontabGeneratorDesc"), href: "/crontab-generator", icon: <CalendarClock className="w-6 h-6 text-cyan-500" />, color: "bg-cyan-50" },
        { name: t("home.tools.textDiff"), desc: t("home.tools.textDiffDesc"), href: "/text-diff", icon: <Braces className="w-6 h-6 text-cyan-500" />, color: "bg-cyan-50" },
        { name: t("home.tools.jsonYamlConverter"), desc: t("home.tools.jsonYamlConverterDesc"), href: "/json-yaml-converter", icon: <FileJson className="w-6 h-6 text-yellow-500" />, color: "bg-yellow-50" },
        { name: t("home.tools.markdownPreview"), desc: t("home.tools.markdownPreviewDesc"), href: "/markdown-preview", icon: <Code className="w-6 h-6 text-purple-500" />, color: "bg-purple-50" },
        { name: t("home.tools.regexTester"), desc: t("home.tools.regexTesterDesc"), href: "/regex-tester", icon: <Braces className="w-6 h-6 text-pink-500" />, color: "bg-pink-50" },
        { name: t("home.tools.ipv4SubnetCalculator"), desc: t("home.tools.ipv4SubnetCalculatorDesc"), href: "/ipv4-subnet-calculator", icon: <Globe className="w-6 h-6 text-blue-500" />, color: "bg-blue-50" },
        { name: t("home.tools.baseConverter"), desc: t("home.tools.baseConverterDesc"), href: "/base-converter", icon: <Calculator className="w-6 h-6 text-indigo-500" />, color: "bg-indigo-50" },
        { name: t("home.tools.httpStatusCode"), desc: t("home.tools.httpStatusCodeDesc"), href: "/http-status-code", icon: <FileCode2 className="w-6 h-6 text-slate-600" />, color: "bg-slate-50" },
        { name: t("home.tools.mimeTypeLookup"), desc: t("home.tools.mimeTypeLookupDesc"), href: "/mime-type-lookup", icon: <FileCode2 className="w-6 h-6 text-sky-600" />, color: "bg-sky-50" },
        { name: t("home.tools.userAgentParser"), desc: t("home.tools.userAgentParserDesc"), href: "/user-agent-parser", icon: <Globe className="w-6 h-6 text-blue-500" />, color: "bg-blue-50" },
        { name: t("home.tools.urlParser"), desc: t("home.tools.urlParserDesc"), href: "/url-parser", icon: <LinkIcon className="w-6 h-6 text-indigo-500" />, color: "bg-indigo-50" },
        { name: t("home.tools.ipv4Converter"), desc: t("home.tools.ipv4ConverterDesc"), href: "/ipv4-converter", icon: <Network className="w-6 h-6 text-cyan-600" />, color: "bg-cyan-50" },
        { name: t("home.tools.ulidGenerator"), desc: t("home.tools.ulidGeneratorDesc"), href: "/ulid-generator", icon: <Fingerprint className="w-6 h-6 text-violet-500" />, color: "bg-violet-50" },
        { name: t("home.tools.metaTagGenerator"), desc: t("home.tools.metaTagGeneratorDesc"), href: "/meta-tag-generator", icon: <Code className="w-6 h-6 text-amber-500" />, color: "bg-amber-50" },
        { name: t("home.tools.svgPlaceholderGenerator"), desc: t("home.tools.svgPlaceholderGeneratorDesc"), href: "/svg-placeholder-generator", icon: <FileImage className="w-6 h-6 text-purple-500" />, color: "bg-purple-50" },
        { name: t("home.tools.emailNormalizer"), desc: t("home.tools.emailNormalizerDesc"), href: "/email-normalizer", icon: <FileText className="w-6 h-6 text-rose-500" />, color: "bg-rose-50" },
        { name: t("home.tools.deviceInfo"), desc: t("home.tools.deviceInfoDesc"), href: "/device-info", icon: <Fingerprint className="w-6 h-6 text-teal-600" />, color: "bg-teal-50" },
      ]
    },
    {
      id: "utility-tools",
      title: t("home.categories.utilityTools"),
      desc: t("home.categories.utilityToolsDesc"),
      tools: [
        { name: t("home.tools.jsonFormatter"), desc: t("home.tools.jsonFormatterDesc"), href: "/json-formatter", icon: <FileJson className="w-6 h-6 text-yellow-500" />, color: "bg-yellow-50", popular: true },
        { name: t("home.tools.wordCounter"), desc: t("home.tools.wordCounterDesc"), href: "/word-counter", icon: <Type className="w-6 h-6 text-blue-500" />, color: "bg-blue-50", popular: true },
        { name: t("home.tools.colorConverter"), desc: t("home.tools.colorConverterDesc"), href: "/color-converter", icon: <Palette className="w-6 h-6 text-pink-500" />, color: "bg-pink-50", popular: true },
        { name: t("home.tools.base64Converter"), desc: t("home.tools.base64ConverterDesc"), href: "/base64-converter", icon: <Binary className="w-6 h-6 text-emerald-500" />, color: "bg-emerald-50" },
        { name: t("home.tools.urlEncoderDecoder"), desc: t("home.tools.urlEncoderDecoderDesc"), href: "/url-encoder-decoder", icon: <Globe className="w-6 h-6 text-indigo-500" />, color: "bg-indigo-50" },
        { name: t("home.tools.timestampConverter"), desc: t("home.tools.timestampConverterDesc"), href: "/timestamp-converter", icon: <Clock className="w-6 h-6 text-amber-500" />, color: "bg-amber-50" },
        { name: t("home.tools.uuidGenerator"), desc: t("home.tools.uuidGeneratorDesc"), href: "/uuid-generator", icon: <Fingerprint className="w-6 h-6 text-violet-500" />, color: "bg-violet-50", popular: true },
        { name: t("home.tools.textCaseConverter"), desc: t("home.tools.textCaseConverterDesc"), href: "/text-case-converter", icon: <CaseSensitive className="w-6 h-6 text-cyan-500" />, color: "bg-cyan-50" },
        { name: t("home.tools.textToBinary"), desc: t("home.tools.textToBinaryDesc"), href: "/text-to-binary", icon: <Binary className="w-6 h-6 text-emerald-600" />, color: "bg-emerald-50" },
        { name: t("home.tools.textToUnicode"), desc: t("home.tools.textToUnicodeDesc"), href: "/text-to-unicode", icon: <FileCode2 className="w-6 h-6 text-blue-600" />, color: "bg-blue-50" },
        { name: t("home.tools.natoPhoneticAlphabet"), desc: t("home.tools.natoPhoneticAlphabetDesc"), href: "/nato-phonetic-alphabet", icon: <Radio className="w-6 h-6 text-cyan-600" />, color: "bg-cyan-50" },
        { name: t("home.tools.asciiArtGenerator"), desc: t("home.tools.asciiArtGeneratorDesc"), href: "/ascii-art-generator", icon: <Type className="w-6 h-6 text-gray-600" />, color: "bg-gray-50" },
        { name: t("home.tools.emojiPicker"), desc: t("home.tools.emojiPickerDesc"), href: "/emoji-picker", icon: <Smile className="w-6 h-6 text-yellow-500" />, color: "bg-yellow-50" },
      ]
    }
  ], [locale]); // eslint-disable-line react-hooks/exhaustive-deps

  const popularTools = useMemo(() => {
    const popular: any[] = [];
    allCategories.forEach(cat => {
      cat.tools.forEach(tool => {
        if ((tool as any).popular) popular.push(tool);
      });
    });
    return popular;
  }, [allCategories]);

  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return allCategories;

    const query = searchQuery.toLowerCase();
    return allCategories.map(category => ({
      ...category,
      tools: category.tools.filter(tool =>
        tool.name.toLowerCase().includes(query) ||
        tool.desc.toLowerCase().includes(query)
      )
    })).filter(category => category.tools.length > 0);
  }, [searchQuery, allCategories]);

  const faqData = dict<{ q: string; a: string }[]>("home.faq") || [];

  return (
    <div className="flex flex-col items-center">
      <SchemaOrg faqs={faqData} />
      {/* Hero Section */}
      <section className="w-full pt-12 pb-16 md:pt-20 md:pb-24 px-4 bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
            {t("home.heroTitle")}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
            {t("home.heroSubtitle")}
          </p>

          {/* Main CTAs */}
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <Link href="/pdf-merge" className="px-8 py-3 bg-primary-600 text-white rounded-xl font-bold text-lg hover:bg-primary-700 transition-colors shadow-md">
              {t("home.tools.mergePdf")}
            </Link>
            <Link href="/image-compressor" className="px-8 py-3 bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 rounded-xl font-bold text-lg hover:bg-gray-800 dark:hover:bg-white transition-colors shadow-md">
              {t("home.tools.compressImage")}
            </Link>
            <Link href="/json-formatter" className="px-8 py-3 bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 rounded-xl font-bold text-lg hover:bg-gray-800 dark:hover:bg-white transition-colors shadow-md">
              {t("home.tools.jsonFormatter")}
            </Link>
          </div>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto mb-10 relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder={t("home.searchPlaceholder")}
              className="block w-full pl-11 pr-4 py-4 border border-gray-200 dark:border-gray-800 rounded-2xl bg-white dark:bg-gray-950 shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search tools"
            />
          </div>

          {/* Popular Tools Quick Access */}
          {!searchQuery && (
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              <span className="text-sm font-medium text-gray-400 mr-2 self-center">{t("home.popularLabel")}</span>
              {popularTools.map((tool) => (
                <Link
                  key={`pop-${tool.href}`}
                  href={tool.href}
                  className="px-4 py-1.5 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-full text-sm font-medium hover:text-primary-600 hover:border-primary-200 transition-all shadow-sm"
                >
                  {tool.name}
                </Link>
              ))}
            </div>
          )}

          <div className="space-y-12">
            {filteredCategories.map((category) => (
              <div key={category.id} id={category.id} className="text-left scroll-mt-20">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-3 text-gray-900 dark:text-white">
                  <span className="w-1.5 h-6 bg-primary-600 rounded-full"></span>
                  {category.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">{category.desc}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {category.tools.map((tool) => (
                    <Link
                      key={tool.href}
                      href={tool.href}
                      className="group p-4 bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm hover:shadow-md hover:border-primary-200 transition-all flex flex-col"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-10 h-10 ${tool.color} dark:bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                          {tool.icon}
                        </div>
                        <span className="font-bold text-base group-hover:text-primary-600 transition-colors line-clamp-1">{tool.name}</span>
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-1 mb-3">{tool.desc}</p>
                      <div className="mt-auto flex items-center text-[10px] font-bold uppercase tracking-wider text-primary-600 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                        {t("home.openTool")} <ArrowRight className="w-3 h-3 ml-1" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            {filteredCategories.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-gray-500">{t("home.noResults").replace("{query}", searchQuery)}</p>
                <button
                  onClick={() => setSearchQuery("")}
                  className="mt-4 text-primary-600 font-medium hover:underline"
                >
                  {t("home.clearSearch")}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Trust Features */}
      <section className="w-full py-16 px-4 border-t border-gray-100 dark:border-gray-900">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center p-6">
            <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mb-4 text-green-600">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2">{t("home.trust.privacyTitle")}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {t("home.trust.privacyDesc")}
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-6">
            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mb-4 text-blue-600">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2">{t("home.trust.localTitle")}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {t("home.trust.localDesc")}
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-6">
            <div className="w-12 h-12 bg-purple-50 dark:bg-purple-900/20 rounded-full flex items-center justify-center mb-4 text-purple-600">
              <User className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2">{t("home.trust.secureTitle")}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {t("home.trust.secureDesc")}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Article */}
      <section className="w-full py-16 px-4 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-3xl mx-auto">
          <div className="prose dark:prose-invert max-w-none">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">{t("home.whyLocalTitle")}</h2>
            <p className="text-gray-600 dark:text-gray-300">
              <span dangerouslySetInnerHTML={{ __html: t("home.whyLocalP1") }} />
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              <span dangerouslySetInnerHTML={{ __html: t("home.whyLocalP2") }} />
            </p>
            <div className="mt-6 text-center">
              <Link href="/file-security" className="text-primary-600 font-medium hover:underline flex items-center justify-center gap-1">
                {t("home.learnMore")} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <h3 className="text-xl font-bold mt-12 mb-4 text-center">{t("home.builtForTitle")}</h3>
            <p className="text-center text-gray-600 dark:text-gray-300">
              {t("home.builtForDesc")}
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center flex items-center justify-center gap-3">
            <HelpCircle className="w-6 h-6 text-primary-600" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqData.map((faq, i) => (
              <div key={i} className="p-5 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
                <h3 className="font-bold text-base mb-2">{faq.q}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
