"use client";

import { useI18n } from "@/lib/i18n/context";

export default function TermsPage() {
  const { t } = useI18n();

  return (
    <div className="py-12 px-4 max-w-4xl mx-auto prose dark:prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6">{t("info.terms.title")}</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">{t("info.terms.lastUpdated")}</p>

      <div className="space-y-8 text-gray-700 dark:text-gray-300">
        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t("info.terms.s1Title")}</h2>
          <p>{t("info.terms.s1Desc")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t("info.terms.s2Title")}</h2>
          <p>{t("info.terms.s2Desc")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t("info.terms.s3Title")}</h2>
          <p>{t("info.terms.s3Desc")}</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>{t("info.terms.s3Item1")}</li>
            <li>{t("info.terms.s3Item2")}</li>
            <li>{t("info.terms.s3Item3")}</li>
            <li>{t("info.terms.s3Item4")}</li>
            <li>{t("info.terms.s3Item5")}</li>
            <li>{t("info.terms.s3Item6")}</li>
          </ul>
          <p className="mt-4">{t("info.terms.s3Desc2")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t("info.terms.s4Title")}</h2>
          <p>{t("info.terms.s4Desc")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t("info.terms.s5Title")}</h2>
          <p>{t("info.terms.s5Desc")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t("info.terms.s6Title")}</h2>
          <p>{t("info.terms.s6Desc")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t("info.terms.s7Title")}</h2>
          <p>{t("info.terms.s7Desc")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t("info.terms.s8Title")}</h2>
          <p dangerouslySetInnerHTML={{ __html: t("info.terms.s8Desc") }} />
        </section>
      </div>
    </div>
  );
}
