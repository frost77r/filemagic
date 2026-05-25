import { Metadata } from "next";
import { getStaticMetadata, getStaticFaqs } from "@/lib/i18n/server";
import SchemaOrg from "@/components/SchemaOrg";


export const metadata: Metadata = getStaticMetadata("tools.pdfMerge.title", "tools.pdfMerge.subtitle", '/pdf-merge');

export default function Layout({ children }: { children: React.ReactNode }) {
  const meta = getStaticMetadata("tools.pdfMerge.title", "tools.pdfMerge.subtitle", "/pdf-merge");
  const faqs = getStaticFaqs("tools.pdfMerge");

  return (
    <>
      <SchemaOrg
        breadcrumbs={[
          { name: "Home", url: "https://filemagic.eu.cc" },
          { name: meta.title as string, url: meta.alternates?.canonical as string }
        ]} 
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
