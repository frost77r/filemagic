import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";
const title = "Temperature Converter";
const description = "Convert temperatures between Celsius, Fahrenheit, and Kelvin locally in your browser.";
const url = "https://filemagic.eu.cc/temperature-converter";
export const metadata: Metadata = { title, description, alternates: { canonical: url } };
export default function Layout({ children }: { children: React.ReactNode }) { return <><SchemaOrg breadcrumbs={[{ name: "Home", url: "https://filemagic.eu.cc" }, { name: title, url }]} isApp toolName={title} toolDescription={description} url={url} faqs={[{ q: "What temperature units are supported?", a: "Celsius, Fahrenheit, and Kelvin are supported. Values below absolute zero are rejected." }]} />{children}</>; }
