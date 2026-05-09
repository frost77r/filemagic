"use client";

import { useI18n } from "@/lib/i18n/context";

export default function AboutPage() {
  const { t } = useI18n();

  return (
    <div className="py-12 px-4 max-w-4xl mx-auto">
      <div className="prose dark:prose-invert max-w-none">
        <h1 className="text-4xl font-bold mb-8">{t("info.about.title")}</h1>

        <p className="text-lg mb-6">{t("info.about.intro")}</p>

        <h2 className="text-2xl font-bold mt-10 mb-4">{t("info.about.missionTitle")}</h2>
        <p>{t("info.about.missionDesc")}</p>

        <h2 className="text-2xl font-bold mt-10 mb-4">{t("info.about.localTitle")}</h2>
        <p dangerouslySetInnerHTML={{ __html: t("info.about.localDesc") }} />

        <h2 className="text-2xl font-bold mt-10 mb-4">{t("info.about.whyTitle")}</h2>
        <p dangerouslySetInnerHTML={{ __html: t("info.about.whyDesc") }} />

        <h3 className="text-xl font-bold mt-6 mb-2">{t("info.about.point1Title")}</h3>
        <p>{t("info.about.point1Desc")}</p>

        <h3 className="text-xl font-bold mt-6 mb-2">{t("info.about.point2Title")}</h3>
        <p>{t("info.about.point2Desc")}</p>

        <h2 className="text-2xl font-bold mt-10 mb-4">{t("info.about.storyTitle")}</h2>
        <p>{t("info.about.storyDesc")}</p>

        <h2 className="text-2xl font-bold mt-10 mb-4">{t("info.about.supportTitle")}</h2>
        <p>{t("info.about.supportDesc")}</p>

        <div className="mt-12 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800">
          <h3 className="text-xl font-bold mb-2">{t("info.about.contactTitle")}</h3>
          <p className="mb-0" dangerouslySetInnerHTML={{ __html: t("info.about.contactDesc") }} />
        </div>
      </div>
    </div>
  );
}
