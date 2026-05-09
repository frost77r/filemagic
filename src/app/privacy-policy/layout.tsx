import { Metadata } from "next";
import { getLocale, getMetadata } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const meta = getMetadata(locale, "info.privacyPolicy.title", "info.privacyPolicy.s1Desc");
  return {
    title: `${meta.title} | FileMagic`,
    description: meta.description,
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
