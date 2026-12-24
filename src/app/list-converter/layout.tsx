import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";
const title = "List Converter";
const description = "Convert line-separated and delimiter-separated lists locally.";
const url = "https://filemagic.eu.cc/list-converter";
export const metadata: Metadata = { title: `${title} | FileMagic`, description, alternates: { canonical: url } };
export default function Layout({ children }: { children: React.ReactNode }) { return <><SchemaOrg isApp toolName={title} toolDescription={description} url={url} breadcrumbs={[{name:"Home",url:"https://filemagic.eu.cc"},{name:title,url}]} />{children}</>; }
