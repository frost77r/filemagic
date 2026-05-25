import { Metadata } from "next";
import { getStaticMetadata, getStaticFaqs } from "@/lib/i18n/server";
import SchemaOrg from "@/components/SchemaOrg";


export const metadata: Metadata = getStaticMetadata("info.fileSecurity.title", "info.fileSecurity.intro", '/file-security');

export default function Layout({ children }: { children: React.ReactNode }) {
  const meta = getStaticMetadata("info.fileSecurity.title", "info.fileSecurity.intro", "/file-security");
  const faqs = getStaticFaqs("info.fileSecurity");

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
