import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";
const title="MIME Type Lookup";const description="Search common MIME types and file extensions in a local reference.";const url="https://filemagic.eu.cc/mime-type-lookup";
export const metadata:Metadata={title,description,alternates:{canonical:url}};
export default function Layout({children}:{children:React.ReactNode}){return <><SchemaOrg breadcrumbs={[{name:"Home",url:"https://filemagic.eu.cc"},{name:title,url}]} isApp toolName={title} toolDescription={description} url={url} faqs={[{q:"Can an extension confirm a file type?",a:"No. Extensions and MIME mappings vary and do not verify file contents."},{q:"Is this reference exhaustive?",a:"No. It contains selected common mappings only."}]}/>{children}</>}
