import { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";
export const metadata: Metadata = { title: "TOML to JSON Converter | FileMagic", description: "Convert TOML to JSON locally in your browser.", alternates: { canonical: "https://filemagic.eu.cc/toml-to-json" } };
export default function Layout({ children }: { children: React.ReactNode }) { return <><SchemaOrg isApp toolName="TOML to JSON Converter" toolDescription="Convert TOML to JSON locally in your browser." url="https://filemagic.eu.cc/toml-to-json" breadcrumbs={[{name:"Home",url:"https://filemagic.eu.cc"},{name:"TOML to JSON Converter",url:"https://filemagic.eu.cc/toml-to-json"}]} />{children}</>; }
