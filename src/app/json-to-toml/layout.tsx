import { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";

export const metadata: Metadata = { title: "JSON to TOML Converter | FileMagic", description: "Convert JSON to TOML locally in your browser.", alternates: { canonical: "https://filemagic.eu.cc/json-to-toml" } };
export default function Layout({ children }: { children: React.ReactNode }) { return <><SchemaOrg isApp toolName="JSON to TOML Converter" toolDescription="Convert JSON to TOML locally in your browser." url="https://filemagic.eu.cc/json-to-toml" breadcrumbs={[{ name: "Home", url: "https://filemagic.eu.cc" }, { name: "JSON to TOML Converter", url: "https://filemagic.eu.cc/json-to-toml" }]} />{children}</>; }
