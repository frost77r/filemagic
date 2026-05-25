import { Metadata } from "next";
import { getStaticMetadata, getStaticFaqs } from "@/lib/i18n/server";
import SchemaOrg from "@/components/SchemaOrg";


export const metadata: Metadata = getStaticMetadata("info.disclaimer.title", "info.disclaimer.intro", '/disclaimer');

export default function Layout({ children }: { children: React.ReactNode }) {
  const meta = getStaticMetadata("info.disclaimer.title", "info.disclaimer.intro", "/disclaimer");
  const faqs = getStaticFaqs("info.disclaimer");

  return (
    <>
      <SchemaOrg
        breadcrumbs={[
          { name: "Home", url: "https://filemagic.eu.cc" },
          { name: meta.title as string, url: meta.alternates?.canonical as string }
        ]} 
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
