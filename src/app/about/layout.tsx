import { Metadata } from "next";
import { getStaticMetadata, getStaticFaqs } from "@/lib/i18n/server";
import SchemaOrg from "@/components/SchemaOrg";


export const metadata: Metadata = getStaticMetadata("info.about.title", "info.about.intro", '/about');

export default function Layout({ children }: { children: React.ReactNode }) {
  const meta = getStaticMetadata("info.about.title", "info.about.intro", "/about");
  const faqs = getStaticFaqs("info.about");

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
