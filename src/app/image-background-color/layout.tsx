import { Metadata } from "next";
import { getStaticMetadata, getStaticFaqs } from "@/lib/i18n/server";
import SchemaOrg from "@/components/SchemaOrg";


export const metadata: Metadata = getStaticMetadata("tools.imageBackgroundColor.title", "tools.imageBackgroundColor.subtitle", '/image-background-color');



export default function Layout({ children }: { children: React.ReactNode }) {
  const meta = getStaticMetadata("tools.imageBackgroundColor.title", "tools.imageBackgroundColor.subtitle", "/image-background-color");
  const faqs = getStaticFaqs("tools.imageBackgroundColor");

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