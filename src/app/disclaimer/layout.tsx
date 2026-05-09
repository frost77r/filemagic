import { Metadata } from "next";
import { getStaticMetadata } from "@/lib/i18n/server";

const meta = getStaticMetadata("info.disclaimer.title", "info.disclaimer.intro");

export const metadata: Metadata = {
  title: `${meta.title} | FileMagic`,
  description: meta.description,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
