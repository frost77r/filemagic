import { Metadata } from "next";
import { getStaticMetadata } from "@/lib/i18n/server";

const meta = getStaticMetadata("info.terms.title", "info.terms.s1Desc");

export const metadata: Metadata = {
  title: `${meta.title} | FileMagic`,
  description: meta.description,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
