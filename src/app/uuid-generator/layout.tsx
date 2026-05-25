import { Metadata } from "next";
import { getStaticMetadata } from "@/lib/i18n/server";

const meta = getStaticMetadata("tools.uuidGenerator.title", "tools.uuidGenerator.subtitle");

export const metadata: Metadata = {
  title: `${meta.title} | FileMagic`,
  description: meta.description,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
