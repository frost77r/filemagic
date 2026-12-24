import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";
const title = "JSON Compressor";
const description = "Compress and format JSON locally in your browser.";
const url = "https://filemagic.eu.cc/json-compress";
export const metadata: Metadata = { title: `${title} | FileMagic`, description, alternates: { canonical: url } };
export default function Layout({ children }: { children: React.ReactNode }) { return <><SchemaOrg isApp toolName={title} toolDescription={description} url={url} breadcrumbs={[{name:"Home",url:"https://filemagic.eu.cc"},{name:title,url}]} />{children}</>; }
