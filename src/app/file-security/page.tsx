"use client";

import { useI18n } from "@/lib/i18n/context";

export default function FileSecurityPage() {
  const { t } = useI18n();

  return (
    <div className="py-12 px-4 max-w-4xl mx-auto">
      <div className="prose dark:prose-invert max-w-none">
        <h1 className="text-4xl font-bold mb-8">{t("info.fileSecurity.title")}</h1>

        <div
          className="p-6 bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200 rounded-2xl border border-red-100 dark:border-red-800 mb-8"
          dangerouslySetInnerHTML={{ __html: t("info.fileSecurity.notice") }}
        />

        <p className="text-lg mb-6" dangerouslySetInnerHTML={{ __html: t("info.fileSecurity.intro") }} />

        <h2 className="text-2xl font-bold mt-10 mb-4">{t("info.fileSecurity.s1Title")}</h2>

        <h3 className="text-xl font-bold mt-6 mb-2">{t("info.fileSecurity.s2Title")}</h3>
        <p>{t("info.fileSecurity.s2Desc")}</p>
        <ul className="list-disc pl-6 space-y-2">
          <li dangerouslySetInnerHTML={{ __html: t("info.fileSecurity.s2Item1") }} />
          <li dangerouslySetInnerHTML={{ __html: t("info.fileSecurity.s2Item2") }} />
        </ul>

        <h3 className="text-xl font-bold mt-6 mb-2">{t("info.fileSecurity.s3Title")}</h3>
        <p>{t("info.fileSecurity.s3Desc")}</p>

        <h2 className="text-2xl font-bold mt-10 mb-4">{t("info.fileSecurity.s4Title")}</h2>
        <p>{t("info.fileSecurity.s4Desc")}</p>

        <h2 className="text-2xl font-bold mt-10 mb-4">{t("info.fileSecurity.s5Title")}</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li dangerouslySetInnerHTML={{ __html: t("info.fileSecurity.s5Item1") }} />
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4">{t("info.fileSecurity.s6Title")}</h2>
        <p dangerouslySetInnerHTML={{ __html: t("info.fileSecurity.s6Desc") }} />

        <p className="mt-12 text-sm text-gray-500 dark:text-gray-400 italic">{t("info.fileSecurity.lastUpdated")}</p>
      </div>
    </div>
  );
}
