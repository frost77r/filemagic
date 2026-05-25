import { Metadata } from "next";
import { getStaticMetadata, getStaticFaqs } from "@/lib/i18n/server";
import SchemaOrg from "@/components/SchemaOrg";


export const metadata: Metadata = getStaticMetadata("tools.colorConverter.title", "tools.colorConverter.subtitle", '/color-converter');

export default function Layout({ children }: { children: React.ReactNode }) {
  const meta = getStaticMetadata("tools.colorConverter.title", "tools.colorConverter.subtitle", "/color-converter");
  const faqs = getStaticFaqs("tools.colorConverter");

  return (
    <>
      <SchemaOrg 
        isApp={true} 
        toolName={meta.title as string} 
        toolDescription={meta.description as string} 
        url={meta.alternates?.canonical as string} 
        faqs={faqs} 
      />
      {children}
    </>
  );
}
