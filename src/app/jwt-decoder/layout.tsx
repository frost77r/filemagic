import { Metadata } from "next";
import { getStaticMetadata, getStaticFaqs } from "@/lib/i18n/server";
import SchemaOrg from "@/components/SchemaOrg";
export const metadata: Metadata = getStaticMetadata("jwt.title", "jwt.subtitle", "/jwt-decoder");
export default function Layout({ children }: { children: React.ReactNode }) { const meta = getStaticMetadata("jwt.title", "jwt.subtitle", "/jwt-decoder"); return <><SchemaOrg breadcrumbs={[{name:"Home",url:"https://filemagic.eu.cc"},{name:meta.title as string,url:meta.alternates?.canonical as string}]} isApp toolName={meta.title as string} toolDescription={meta.description as string} url={meta.alternates?.canonical as string} faqs={getStaticFaqs("jwt")} />{children}</>; }
