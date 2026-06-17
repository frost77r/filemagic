"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12 text-center md:text-left">
          <div className="lg:col-span-2">
            <h3 className="font-bold text-lg mb-4 text-primary-600">{t("footer.brandTitle")}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-sm">
              {t("footer.brandDesc")}
            </p>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-4">{t("footer.pdfImage")}</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li><Link href="/pdf-merge" className="hover:text-primary-600">{t("footer.mergePdf")}</Link></li>
              <li><Link href="/pdf-split" className="hover:text-primary-600">{t("footer.splitPdf")}</Link></li>
              <li><Link href="/pdf-remove-pages" className="hover:text-primary-600">{t("footer.removePages")}</Link></li>
              <li><Link href="/pdf-rotate" className="hover:text-primary-600">{t("footer.rotatePdf")}</Link></li>
              <li><Link href="/jpg-to-pdf" className="hover:text-primary-600">{t("footer.jpgToPdf")}</Link></li>
              <li><Link href="/images-to-pdf" className="hover:text-primary-600">{t("footer.imagesToPdf")}</Link></li>
              <li><Link href="/image-compressor" className="hover:text-primary-600">{t("footer.compressImage")}</Link></li>
              <li><Link href="/image-resizer" className="hover:text-primary-600">{t("footer.resizeImage")}</Link></li>
              <li><Link href="/image-background-color" className="hover:text-primary-600">{t("footer.imageBackgroundColor")}</Link></li>
              <li><Link href="/pdf-reorder" className="hover:text-primary-600">{t("footer.pdfReorder")}</Link></li>
              <li><Link href="/pdf-to-images" className="hover:text-primary-600">{t("footer.pdfToImages")}</Link></li>
              <li><Link href="/image-converter" className="hover:text-primary-600">{t("footer.imageConverter")}</Link></li>
              <li><Link href="/remove-exif" className="hover:text-primary-600">{t("footer.removeExif")}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-4">{t("footer.dataText")}</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li><Link href="/excel-to-csv" className="hover:text-primary-600">{t("footer.excelToCsv")}</Link></li>
              <li><Link href="/csv-to-excel" className="hover:text-primary-600">{t("footer.csvToExcel")}</Link></li>
              <li><Link href="/docx-to-html" className="hover:text-primary-600">{t("footer.docxToHtml")}</Link></li>
              <li><Link href="/json-formatter" className="hover:text-primary-600">{t("footer.jsonFormatter")}</Link></li>
              <li><Link href="/word-counter" className="hover:text-primary-600">{t("footer.wordCounter")}</Link></li>
              <li><Link href="/color-converter" className="hover:text-primary-600">{t("footer.colorConverter")}</Link></li>
              <li><Link href="/base64-converter" className="hover:text-primary-600">{t("footer.base64Converter")}</Link></li>
              <li><Link href="/url-encoder-decoder" className="hover:text-primary-600">{t("footer.urlEncoderDecoder")}</Link></li>
              <li><Link href="/timestamp-converter" className="hover:text-primary-600">{t("footer.timestampConverter")}</Link></li>
              <li><Link href="/uuid-generator" className="hover:text-primary-600">{t("footer.uuidGenerator")}</Link></li>
              <li><Link href="/text-case-converter" className="hover:text-primary-600">{t("footer.textCaseConverter")}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-4">{t("footer.information")}</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li><Link href="/about" className="hover:text-primary-600">{t("footer.aboutUs")}</Link></li>      
              <li><Link href="/blog" className="hover:text-primary-600">{t("footer.blog")}</Link></li>      
              <li><Link href="/file-security" className="hover:text-primary-600">{t("footer.fileSecurity")}</Link></li>              <li><Link href="/disclaimer" className="hover:text-primary-600">{t("footer.disclaimer")}</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-primary-600">{t("footer.privacyPolicy")}</Link></li>
              <li><Link href="/terms" className="hover:text-primary-600">{t("footer.termsOfService")}</Link></li>
              <li><Link href="/contact" className="hover:text-primary-600">{t("footer.contact")}</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 dark:border-gray-800 text-center text-xs text-gray-400">
          <p>&copy; {new Date().getFullYear()} {t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
