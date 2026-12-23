import { Metadata } from "next";
import { getStaticMetadata, getStaticFaqs } from "@/lib/i18n/server";
import SchemaOrg from "@/components/SchemaOrg";

export const metadata: Metadata = getStaticMetadata("qr.title", "qr.subtitle", "/qr-code-generator");

export default function Layout({ children }: { children: React.ReactNode }) {
  const meta = getStaticMetadata("qr.title", "qr.subtitle", "/qr-code-generator");
  return (
    <>
      <SchemaOrg
        breadcrumbs={[{ name: "Home", url: "https://filemagic.eu.cc" }, { name: meta.title as string, url: meta.alternates?.canonical as string }]}
        isApp
        toolName={meta.title as string}
        toolDescription={meta.description as string}
        url={meta.alternates?.canonical as string}
        faqs={getStaticFaqs("qr")}
      />
      {children}
    </>
  );
}
