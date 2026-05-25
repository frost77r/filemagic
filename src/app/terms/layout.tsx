import { Metadata } from "next";
import { getStaticMetadata, getStaticFaqs } from "@/lib/i18n/server";
import SchemaOrg from "@/components/SchemaOrg";


export const metadata: Metadata = getStaticMetadata("info.terms.title", "info.terms.s1Desc", '/terms');

export default function Layout({ children }: { children: React.ReactNode }) {
  const meta = getStaticMetadata("info.terms.title", "info.terms.s1Desc", "/terms");
  const faqs = getStaticFaqs("info.terms");

  return (
    <>
      <SchemaOrg 
        isApp={false} 
        toolName={meta.title as string} 
        toolDescription={meta.description as string} 
        url={meta.alternates?.canonical as string} 
        faqs={faqs} 
      />
      {children}
    </>
  );
}
