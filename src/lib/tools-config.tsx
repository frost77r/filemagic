import { useMemo } from "react";
import {
  FileStack, Scissors, Image as ImageIcon, Zap, Maximize, Code, Table,
  FileSpreadsheet, FileJson, Type, Palette, Binary, Globe, Clock,
  Fingerprint, CaseSensitive, RotateCw, Trash2, Images, ArrowRightLeft, ShieldOff, FileImage, Layers,
  QrCode, Hash, KeyRound, Braces, CalendarClock, Code2, Link, FileText, BookType, Radio, Calculator, ListChecks,
  FileCode2, FileInput, FileOutput, Palette as PaletteIcon, ShieldCheck, Network, Thermometer, Percent,
  Binary as BinaryIcon, CodeXml, FileCode, AlignLeft, Smile
} from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

export function useToolsConfig() {
  const { t, locale } = useI18n();

  return useMemo(() => [
    {
      id: "pdf-tools",
      title: t("home.categories.pdfTools"),
      desc: t("home.categories.pdfToolsDesc"),
      tools: [
        { name: t("home.tools.mergePdf"), desc: t("home.tools.mergePdfDesc"), href: "/pdf-merge", icon: <FileStack className="w-6 h-6 text-orange-500" />, color: "bg-orange-50", popular: true },
        { name: t("home.tools.splitPdf"), desc: t("home.tools.splitPdfDesc"), href: "/pdf-split", icon: <Scissors className="w-6 h-6 text-red-500" />, color: "bg-red-50" },
        { name: t("home.tools.pdfReorder"), desc: t("home.tools.pdfReorderDesc"), href: "/pdf-reorder", icon: <Layers className="w-6 h-6 text-blue-500" />, color: "bg-blue-50", popular: true },
        { name: t("home.tools.removePages"), desc: t("home.tools.removePagesDesc"), href: "/pdf-remove-pages", icon: <Trash2 className="w-6 h-6 text-red-600" />, color: "bg-red-50", popular: true },
        { name: t("home.tools.rotatePdf"), desc: t("home.tools.rotatePdfDesc"), href: "/pdf-rotate", icon: <RotateCw className="w-6 h-6 text-green-600" />, color: "bg-green-50" },
        { name: t("home.tools.jpgToPdf"), desc: t("home.tools.jpgToPdfDesc"), href: "/jpg-to-pdf", icon: <ImageIcon className="w-6 h-6 text-purple-500" />, color: "bg-purple-50" },
        { name: t("home.tools.imagesToPdf"), desc: t("home.tools.imagesToPdfDesc"), href: "/images-to-pdf", icon: <Images className="w-6 h-6 text-indigo-500" />, color: "bg-indigo-50", popular: true },
        { name: t("home.tools.pdfToImages"), desc: t("home.tools.pdfToImagesDesc"), href: "/pdf-to-images", icon: <FileImage className="w-6 h-6 text-emerald-500" />, color: "bg-emerald-50" },
      ]
    },
    {
      id: "image-tools",
      title: t("home.categories.imageTools"),
      desc: t("home.categories.imageToolsDesc"),
      tools: [
        { name: t("home.tools.imageConverter"), desc: t("home.tools.imageConverterDesc"), href: "/image-converter", icon: <ArrowRightLeft className="w-6 h-6 text-indigo-500" />, color: "bg-indigo-50", popular: true },
        { name: t("home.tools.compressImage"), desc: t("home.tools.compressImageDesc"), href: "/image-compressor", icon: <Zap className="w-6 h-6 text-orange-500" />, color: "bg-orange-50", popular: true },
        { name: t("home.tools.removeExif"), desc: t("home.tools.removeExifDesc"), href: "/remove-exif", icon: <ShieldOff className="w-6 h-6 text-rose-500" />, color: "bg-rose-50" },
        { name: t("home.tools.resizeImage"), desc: t("home.tools.resizeImageDesc"), href: "/image-resizer", icon: <Maximize className="w-6 h-6 text-purple-500" />, color: "bg-purple-50" },
        { name: t("home.tools.imageBackgroundColor"), desc: t("home.tools.imageBackgroundColorDesc"), href: "/image-background-color", icon: <ImageIcon className="w-6 h-6 text-blue-500" />, color: "bg-blue-50" },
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
        { name: t("home.tools.htmlEntityConverter"), desc: t("home.tools.htmlEntityConverterDesc"), href: "/html-entity-converter", icon: <Code2 className="w-6 h-6 text-orange-500" />, color: "bg-orange-50" },
        { name: t("home.tools.urlSlugGenerator"), desc: t("home.tools.urlSlugGeneratorDesc"), href: "/url-slug-generator", icon: <Link className="w-6 h-6 text-blue-500" />, color: "bg-blue-50" },
        { name: t("home.tools.loremIpsumGenerator"), desc: t("home.tools.loremIpsumGeneratorDesc"), href: "/lorem-ipsum-generator", icon: <FileText className="w-6 h-6 text-amber-500" />, color: "bg-amber-50" },
        { name: t("home.tools.romanNumeralConverter"), desc: t("home.tools.romanNumeralConverterDesc"), href: "/roman-numeral-converter", icon: <BookType className="w-6 h-6 text-violet-500" />, color: "bg-violet-50" },
        { name: t("home.tools.morseCodeConverter"), desc: t("home.tools.morseCodeConverterDesc"), href: "/morse-code-converter", icon: <Radio className="w-6 h-6 text-emerald-500" />, color: "bg-emerald-50" },
        { name: t("home.tools.baseConverter"), desc: t("home.tools.baseConverterDesc"), href: "/base-converter", icon: <Calculator className="w-6 h-6 text-indigo-500" />, color: "bg-indigo-50" },
        { name: t("home.tools.textDeduplicator"), desc: t("home.tools.textDeduplicatorDesc"), href: "/text-deduplicator", icon: <ListChecks className="w-6 h-6 text-teal-500" />, color: "bg-teal-50" },
        { name: t("home.tools.csvToJson"), desc: t("home.tools.csvToJsonDesc"), href: "/csv-to-json", icon: <FileInput className="w-6 h-6 text-green-600" />, color: "bg-green-50" },
        { name: t("home.tools.jsonToCsv"), desc: t("home.tools.jsonToCsvDesc"), href: "/json-to-csv", icon: <FileOutput className="w-6 h-6 text-emerald-600" />, color: "bg-emerald-50" },
        { name: t("home.tools.jsonToToml"), desc: t("home.tools.jsonToTomlDesc"), href: "/json-to-toml", icon: <FileCode2 className="w-6 h-6 text-amber-600" />, color: "bg-amber-50" },
        { name: t("home.tools.jsonToXml"), desc: t("home.tools.jsonToXmlDesc"), href: "/json-to-xml", icon: <CodeXml className="w-6 h-6 text-blue-600" />, color: "bg-blue-50" },
        { name: t("home.tools.tomlToJson"), desc: t("home.tools.tomlToJsonDesc"), href: "/toml-to-json", icon: <FileCode className="w-6 h-6 text-orange-600" />, color: "bg-orange-50" },
        { name: t("home.tools.xmlFormatter"), desc: t("home.tools.xmlFormatterDesc"), href: "/xml-formatter", icon: <CodeXml className="w-6 h-6 text-cyan-600" />, color: "bg-cyan-50" },
        { name: t("home.tools.sqlFormatter"), desc: t("home.tools.sqlFormatterDesc"), href: "/sql-formatter", icon: <AlignLeft className="w-6 h-6 text-indigo-600" />, color: "bg-indigo-50" },
        { name: t("home.tools.chmodCalculator"), desc: t("home.tools.chmodCalculatorDesc"), href: "/chmod-calculator", icon: <ShieldCheck className="w-6 h-6 text-violet-600" />, color: "bg-violet-50" },
        { name: t("home.tools.macAddressGenerator"), desc: t("home.tools.macAddressGeneratorDesc"), href: "/mac-address-generator", icon: <Network className="w-6 h-6 text-rose-600" />, color: "bg-rose-50" },
        { name: t("home.tools.randomPortGenerator"), desc: t("home.tools.randomPortGeneratorDesc"), href: "/random-port-generator", icon: <BinaryIcon className="w-6 h-6 text-sky-600" />, color: "bg-sky-50" },
        { name: t("home.tools.temperatureConverter"), desc: t("home.tools.temperatureConverterDesc"), href: "/temperature-converter", icon: <Thermometer className="w-6 h-6 text-red-500" />, color: "bg-red-50" },
        { name: t("home.tools.percentageCalculator"), desc: t("home.tools.percentageCalculatorDesc"), href: "/percentage-calculator", icon: <Percent className="w-6 h-6 text-lime-600" />, color: "bg-lime-50" },
        { name: t("home.tools.paletteGenerator"), desc: t("home.tools.paletteGeneratorDesc"), href: "/palette-generator", icon: <PaletteIcon className="w-6 h-6 text-pink-500" />, color: "bg-pink-50" },
        { name: t("home.tools.httpStatusCode"), desc: t("home.tools.httpStatusCodeDesc"), href: "/http-status-code", icon: <Code2 className="w-6 h-6 text-slate-600" />, color: "bg-slate-50" },
        { name: t("home.tools.mimeTypeLookup"), desc: t("home.tools.mimeTypeLookupDesc"), href: "/mime-type-lookup", icon: <FileCode className="w-6 h-6 text-sky-600" />, color: "bg-sky-50" },
        { name: t("home.tools.userAgentParser"), desc: t("home.tools.userAgentParserDesc"), href: "/user-agent-parser", icon: <Globe className="w-6 h-6 text-blue-500" />, color: "bg-blue-50" },
        { name: t("home.tools.urlParser"), desc: t("home.tools.urlParserDesc"), href: "/url-parser", icon: <Link className="w-6 h-6 text-indigo-500" />, color: "bg-indigo-50" },
        { name: t("home.tools.ipv4Converter"), desc: t("home.tools.ipv4ConverterDesc"), href: "/ipv4-converter", icon: <Network className="w-6 h-6 text-cyan-600" />, color: "bg-cyan-50" },
        { name: t("home.tools.ulidGenerator"), desc: t("home.tools.ulidGeneratorDesc"), href: "/ulid-generator", icon: <Fingerprint className="w-6 h-6 text-violet-500" />, color: "bg-violet-50" },
        { name: t("home.tools.metaTagGenerator"), desc: t("home.tools.metaTagGeneratorDesc"), href: "/meta-tag-generator", icon: <Code className="w-6 h-6 text-amber-500" />, color: "bg-amber-50" },
        { name: t("home.tools.svgPlaceholderGenerator"), desc: t("home.tools.svgPlaceholderGeneratorDesc"), href: "/svg-placeholder-generator", icon: <FileImage className="w-6 h-6 text-purple-500" />, color: "bg-purple-50" },
        { name: t("home.tools.emailNormalizer"), desc: t("home.tools.emailNormalizerDesc"), href: "/email-normalizer", icon: <FileText className="w-6 h-6 text-rose-500" />, color: "bg-rose-50" },
        { name: t("home.tools.deviceInfo"), desc: t("home.tools.deviceInfoDesc"), href: "/device-info", icon: <FileText className="w-6 h-6 text-teal-600" />, color: "bg-teal-50" },
        { name: t("home.tools.keyboardKeyCode"), desc: t("home.tools.keyboardKeyCodeDesc"), href: "/keyboard-key-code", icon: <Code2 className="w-6 h-6 text-slate-600" />, color: "bg-slate-50" },
        { name: t("home.tools.basicAuthGenerator"), desc: t("home.tools.basicAuthGeneratorDesc"), href: "/basic-auth-generator", icon: <KeyRound className="w-6 h-6 text-violet-600" />, color: "bg-violet-50" },
        { name: t("home.tools.dockerRunToCompose"), desc: t("home.tools.dockerRunToComposeDesc"), href: "/docker-run-to-compose", icon: <Code2 className="w-6 h-6 text-blue-600" />, color: "bg-blue-50" },
        { name: t("home.tools.ipv6UlaGenerator"), desc: t("home.tools.ipv6UlaGeneratorDesc"), href: "/ipv6-ula-generator", icon: <Network className="w-6 h-6 text-cyan-600" />, color: "bg-cyan-50" },
        { name: t("home.tools.jsonCompress"), desc: t("home.tools.jsonCompressDesc"), href: "/json-compress", icon: <Braces className="w-6 h-6 text-amber-600" />, color: "bg-amber-50" },
        { name: t("home.tools.jsonDiff"), desc: t("home.tools.jsonDiffDesc"), href: "/json-diff", icon: <Braces className="w-6 h-6 text-pink-600" />, color: "bg-pink-50" },
        { name: t("home.tools.yamlViewer"), desc: t("home.tools.yamlViewerDesc"), href: "/yaml-viewer", icon: <FileJson className="w-6 h-6 text-orange-600" />, color: "bg-orange-50" },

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
        { name: t("home.tools.textToUnicode"), desc: t("home.tools.textToUnicodeDesc"), href: "/text-to-unicode", icon: <Code2 className="w-6 h-6 text-blue-600" />, color: "bg-blue-50" },
        { name: t("home.tools.natoPhoneticAlphabet"), desc: t("home.tools.natoPhoneticAlphabetDesc"), href: "/nato-phonetic-alphabet", icon: <Radio className="w-6 h-6 text-cyan-600" />, color: "bg-cyan-50" },
        { name: t("home.tools.asciiArtGenerator"), desc: t("home.tools.asciiArtGeneratorDesc"), href: "/ascii-art-generator", icon: <Type className="w-6 h-6 text-gray-600" />, color: "bg-gray-50" },
        { name: t("home.tools.emojiPicker"), desc: t("home.tools.emojiPickerDesc"), href: "/emoji-picker", icon: <Smile className="w-6 h-6 text-yellow-500" />, color: "bg-yellow-50" },
        { name: t("home.tools.etaCalculator"), desc: t("home.tools.etaCalculatorDesc"), href: "/eta-calculator", icon: <Clock className="w-6 h-6 text-sky-600" />, color: "bg-sky-50" },
        { name: t("home.tools.mathExpressionCalculator"), desc: t("home.tools.mathExpressionCalculatorDesc"), href: "/math-expression-calculator", icon: <Calculator className="w-6 h-6 text-indigo-600" />, color: "bg-indigo-50" },
        { name: t("home.tools.passwordStrength"), desc: t("home.tools.passwordStrengthDesc"), href: "/password-strength", icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />, color: "bg-emerald-50" },
        { name: t("home.tools.stopwatch"), desc: t("home.tools.stopwatchDesc"), href: "/stopwatch", icon: <Clock className="w-6 h-6 text-rose-600" />, color: "bg-rose-50" },
        { name: t("home.tools.ibanValidator"), desc: t("home.tools.ibanValidatorDesc"), href: "/iban-validator", icon: <Hash className="w-6 h-6 text-teal-600" />, color: "bg-teal-50" },
        { name: t("home.tools.phoneNumberParser"), desc: t("home.tools.phoneNumberParserDesc"), href: "/phone-number-parser", icon: <Globe className="w-6 h-6 text-green-600" />, color: "bg-green-50" },
        { name: t("home.tools.listConverter"), desc: t("home.tools.listConverterDesc"), href: "/list-converter", icon: <ListChecks className="w-6 h-6 text-lime-600" />, color: "bg-lime-50" },
        { name: t("home.tools.stringObfuscator"), desc: t("home.tools.stringObfuscatorDesc"), href: "/string-obfuscator", icon: <AlignLeft className="w-6 h-6 text-gray-600" />, color: "bg-gray-50" },
      ]
    }
  ], [locale, t]);
}
