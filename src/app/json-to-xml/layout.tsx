import { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";

export const metadata: Metadata = {
  title: "JSON to XML Converter | FileMagic",
  description: "Convert JSON to escaped, readable XML locally in your browser.",
  alternates: { canonical: "https://filemagic.eu.cc/json-to-xml" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    <SchemaOrg
      isApp
      toolName="JSON to XML Converter"
      toolDescription="Convert JSON to escaped, readable XML locally in your browser."
      url="https://filemagic.eu.cc/json-to-xml"
      breadcrumbs={[
        { name: "Home", url: "https://filemagic.eu.cc" },
        { name: "JSON to XML Converter", url: "https://filemagic.eu.cc/json-to-xml" },
      ]}
    />
    {children}
  </>;
}
