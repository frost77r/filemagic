"use client";

import { useI18n } from "@/lib/i18n/context";
import { Mail, HelpCircle, MessageSquare } from "lucide-react";

export default function ContactPage() {
  const { t } = useI18n();

  return (
    <div className="py-12 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">{t("info.contact.title")}</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          {t("info.contact.subtitle")}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-2xl font-bold mb-6">{t("info.contact.reachTitle")}</h2>
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary-50 dark:bg-primary-900/20 rounded-xl flex items-center justify-center flex-shrink-0 text-primary-600">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{t("info.contact.emailTitle")}</h3>
                <p className="break-all text-primary-600 dark:text-primary-400 font-medium mb-1">newfrost77r1@gmail.com</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {t("info.contact.emailDesc")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center flex-shrink-0 text-blue-600">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{t("info.contact.feedbackTitle")}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {t("info.contact.feedbackDesc")}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-950 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800">
          <h2 className="text-2xl font-bold mb-6">{t("info.contact.formTitle")}</h2>
          <div
            className="p-6 bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-200 rounded-xl text-sm mb-6 border border-amber-100 dark:border-amber-800"
            dangerouslySetInnerHTML={{ __html: t("info.contact.formNotice") }}
          />
          <form className="space-y-4 opacity-50 cursor-not-allowed">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t("info.contact.formName")}</label>
              <input type="text" id="name" disabled className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl outline-none" placeholder={t("info.contact.formPlaceholderName")} />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t("info.contact.formEmail")}</label>
              <input type="email" id="email" disabled className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl outline-none" placeholder={t("info.contact.formPlaceholderEmail")} />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t("info.contact.formMessage")}</label>
              <textarea id="message" rows={4} disabled className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl outline-none" placeholder={t("info.contact.formPlaceholderMessage")}></textarea>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-800 text-gray-500 dark:text-gray-400 font-semibold py-3 px-4 rounded-xl text-center">
              {t("info.contact.formButton")}
            </div>
          </form>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-3xl font-bold mb-8 text-center flex items-center justify-center gap-2">
          <HelpCircle className="w-8 h-8 text-primary-600" />
          {t("info.contact.faqTitle")}
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h3 className="font-bold text-lg mb-2">{t("info.contact.faqQ1")}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {t("info.contact.faqA1")}
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h3 className="font-bold text-lg mb-2">{t("info.contact.faqQ2")}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {t("info.contact.faqA2")}
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h3 className="font-bold text-lg mb-2">{t("info.contact.faqQ3")}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {t("info.contact.faqA3")}
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h3 className="font-bold text-lg mb-2">{t("info.contact.faqQ4")}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {t("info.contact.faqA4")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
