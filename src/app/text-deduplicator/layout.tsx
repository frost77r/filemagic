import { Metadata } from "next";
import { getStaticMetadata, getStaticFaqs } from "@/lib/i18n/server";
import SchemaOrg from "@/components/SchemaOrg";
const meta = getStaticMetadata("dedupe.title", "dedupe.subtitle", "/text-deduplicator");
export const metadata: Metadata = meta;
export default function Layout({ children }: { children: React.ReactNode }) { return <><SchemaOrg breadcrumbs={[{ name: "Home", url: "https://filemagic.eu.cc" }, { name: meta.title as string, url: meta.alternates?.canonical as string }]} isApp toolName={meta.title as string} toolDescription={meta.description as string} url={meta.alternates?.canonical as string} faqs={getStaticFaqs("dedupe")} />{children}</>; }
