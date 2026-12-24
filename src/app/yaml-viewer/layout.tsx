import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";
const title = "YAML Viewer";
const description = "Parse and inspect YAML locally in your browser.";
const url = "https://filemagic.eu.cc/yaml-viewer";
export const metadata: Metadata = { title: `${title} | FileMagic`, description, alternates: { canonical: url } };
export default function Layout({ children }: { children: React.ReactNode }) { return <><SchemaOrg isApp toolName={title} toolDescription={description} url={url} breadcrumbs={[{name:"Home",url:"https://filemagic.eu.cc"},{name:title,url}]} />{children}</>; }
