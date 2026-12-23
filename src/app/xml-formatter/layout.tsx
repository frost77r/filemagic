import { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";
export const metadata: Metadata = { title: "XML Formatter | FileMagic", description: "Format and indent XML locally in your browser.", alternates: { canonical: "https://filemagic.eu.cc/xml-formatter" } };
export default function Layout({ children }: { children: React.ReactNode }) { return <><SchemaOrg isApp toolName="XML Formatter" toolDescription="Format and indent XML locally in your browser." url="https://filemagic.eu.cc/xml-formatter" breadcrumbs={[{name:"Home",url:"https://filemagic.eu.cc"},{name:"XML Formatter",url:"https://filemagic.eu.cc/xml-formatter"}]} />{children}</>; }
