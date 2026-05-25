import { Metadata } from "next";
import { getStaticMetadata, getStaticFaqs } from "@/lib/i18n/server";
import SchemaOrg from "@/components/SchemaOrg";


export const metadata: Metadata = getStaticMetadata("tools.resizeImage.title", "tools.resizeImage.subtitle", '/image-resizer');

export default function Layout({ children }: { children: React.ReactNode }) {
  const meta = getStaticMetadata("tools.resizeImage.title", "tools.resizeImage.subtitle", "/image-resizer");
  const faqs = getStaticFaqs("tools.resizeImage");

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
