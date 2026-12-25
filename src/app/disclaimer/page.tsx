"use client";

import { useI18n } from "@/lib/i18n/context";

export default function DisclaimerPage() {
  const { t } = useI18n();

  return (
    <div className="py-12 px-4 max-w-4xl mx-auto">
      <div className="prose dark:prose-invert max-w-none">
        <h1 className="text-4xl font-bold mb-8">{t("info.disclaimer.title")}</h1>

        <p className="text-lg mb-6">{t("info.disclaimer.intro")}</p>

        <h2 className="text-2xl font-bold mt-10 mb-4">{t("info.disclaimer.s1Title")}</h2>
        <p>{t("info.disclaimer.s1Desc")}</p>
        <p>{t("info.disclaimer.s1Desc2")}</p>

        <h2 className="text-2xl font-bold mt-10 mb-4">{t("info.disclaimer.s2Title")}</h2>
        <p>{t("info.disclaimer.s2Desc")}</p>
        <p>{t("info.disclaimer.s2Desc2")}</p>

        <h2 className="text-2xl font-bold mt-10 mb-4">{t("info.disclaimer.s3Title")}</h2>
        <p>{t("info.disclaimer.s3Desc")}</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>{t("info.disclaimer.s3Item1")}</li>
          <li>{t("info.disclaimer.s3Item2")}</li>
          <li>{t("info.disclaimer.s3Item3")}</li>
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4">{t("info.disclaimer.s4Title")}</h2>
        <p>{t("info.disclaimer.s4Desc")}</p>

        <h2 className="text-2xl font-bold mt-10 mb-4">{t("info.disclaimer.s5Title")}</h2>
        <p>{t("info.disclaimer.s5Desc")}</p>

        <h2 className="text-2xl font-bold mt-10 mb-4">{t("info.disclaimer.s6Title")}</h2>
        <p>{t("info.disclaimer.s6Desc")}</p>

        <h2 className="text-2xl font-bold mt-10 mb-4">{t("info.disclaimer.s7Title")}</h2>
        <p>{t("info.disclaimer.s7Desc")}</p>

        <h2 className="text-2xl font-bold mt-10 mb-4">{t("info.disclaimer.s8Title")}</h2>
        <p>{t("info.disclaimer.s8Desc")}</p>

        <h2 className="text-2xl font-bold mt-10 mb-4">{t("info.disclaimer.s9Title")}</h2>
        <p dangerouslySetInnerHTML={{ __html: t("info.disclaimer.s9Desc") }} />

        <p className="mt-12 text-sm text-gray-500 italic dark:text-gray-400">{t("info.disclaimer.lastUpdated")}</p>
      </div>
    </div>
  );
}
