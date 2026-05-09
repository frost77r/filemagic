"use client";

import { useI18n } from "@/lib/i18n/context";

export default function PrivacyPolicyPage() {
  const { t } = useI18n();

  return (
    <div className="py-12 px-4 max-w-4xl mx-auto prose dark:prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6">{t("info.privacyPolicy.title")}</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">{t("info.privacyPolicy.lastUpdated")}</p>

      <div className="space-y-8 text-gray-700 dark:text-gray-300">
        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t("info.privacyPolicy.s1Title")}</h2>
          <p>{t("info.privacyPolicy.s1Desc")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t("info.privacyPolicy.s2Title")}</h2>
          <p>{t("info.privacyPolicy.s2Desc")}</p>
          <ul className="list-disc pl-6 space-y-2">
            <li dangerouslySetInnerHTML={{ __html: t("info.privacyPolicy.s2Item1") }} />
            <li dangerouslySetInnerHTML={{ __html: t("info.privacyPolicy.s2Item2") }} />
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t("info.privacyPolicy.s3Title")}</h2>
          <p>{t("info.privacyPolicy.s3Desc")}</p>
          <ul className="list-disc pl-6 space-y-2">
            <li dangerouslySetInnerHTML={{ __html: t("info.privacyPolicy.s3Item1") }} />
            <li dangerouslySetInnerHTML={{ __html: t("info.privacyPolicy.s3Item2") }} />
            <li dangerouslySetInnerHTML={{ __html: t("info.privacyPolicy.s3Item3") }} />
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t("info.privacyPolicy.s4Title")}</h2>
          <p>{t("info.privacyPolicy.s4Desc")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t("info.privacyPolicy.s5Title")}</h2>
          <p>{t("info.privacyPolicy.s5Desc")}</p>
          <ul className="list-disc pl-6 space-y-2">
            <li dangerouslySetInnerHTML={{ __html: t("info.privacyPolicy.s5Item1") }} />
            <li dangerouslySetInnerHTML={{ __html: t("info.privacyPolicy.s5Item2") }} />
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t("info.privacyPolicy.s6Title")}</h2>
          <p>{t("info.privacyPolicy.s6Desc")}</p>
          <p
            className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800"
            dangerouslySetInnerHTML={{ __html: t("info.privacyPolicy.s6Note") }}
          />
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t("info.privacyPolicy.s7Title")}</h2>
          <p dangerouslySetInnerHTML={{ __html: t("info.privacyPolicy.s7Desc") }} />
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t("info.privacyPolicy.s8Title")}</h2>
          <p>{t("info.privacyPolicy.s8Desc")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{t("info.privacyPolicy.s9Title")}</h2>
          <p dangerouslySetInnerHTML={{ __html: t("info.privacyPolicy.s9Desc") }} />
        </section>
      </div>
    </div>
  );
}
