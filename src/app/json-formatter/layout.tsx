import { Metadata } from "next";
import { getLocale, getMetadata } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const meta = getMetadata(locale, "tools.jsonFormatter.title", "tools.jsonFormatter.subtitle");
  return {
    title: `${meta.title} | FileMagic`,
    description: meta.description,
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
