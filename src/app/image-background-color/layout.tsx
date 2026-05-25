import { Metadata } from "next";
import { getStaticMetadata } from "@/lib/i18n/server";

const meta = getStaticMetadata("tools.imageBackgroundColor.title", "tools.imageBackgroundColor.subtitle");

export const metadata: Metadata = {
  title: `${meta.title} | FileMagic`,
  description: meta.description,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}