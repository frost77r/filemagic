import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";
const title = "MAC Address Generator";
const description = "Generate random 48-bit MAC address display values locally in your browser.";
const url = "https://filemagic.eu.cc/mac-address-generator";
export const metadata: Metadata = { title, description, alternates: { canonical: url } };
export default function Layout({ children }: { children: React.ReactNode }) { return <><SchemaOrg breadcrumbs={[{ name: "Home", url: "https://filemagic.eu.cc" }, { name: title, url }]} isApp toolName={title} toolDescription={description} url={url} faqs={[{ q: "Are generated MAC addresses registered or unique?", a: "No. These are random EUI-48 display values, not registered vendor addresses or guaranteed unused network addresses." }]} />{children}</>; }
