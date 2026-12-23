import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";
const title = "HTTP Status Code Lookup";
const description = "Search common HTTP status codes using a local reference; no live requests are made.";
const url = "https://filemagic.eu.cc/http-status-code";
export const metadata: Metadata = { title, description, alternates: { canonical: url } };
export default function Layout({ children }: { children: React.ReactNode }) { return <><SchemaOrg breadcrumbs={[{name:"Home",url:"https://filemagic.eu.cc"},{name:title,url}]} isApp toolName={title} toolDescription={description} url={url} faqs={[{q:"Does this check a live website?",a:"No. It searches a limited local reference and makes no request."},{q:"Does an unlisted code mean invalid?",a:"No. It means the code is not included in this limited reference."}]}/>{children}</>; }
