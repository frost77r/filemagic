import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";
const title = "Device Information";
const description = "View browser-reported device and display information without requesting permissions.";
const url = "https://filemagic.eu.cc/device-info";
export const metadata: Metadata = { title, description, alternates: { canonical: url } };
export default function Layout({ children }: { children: React.ReactNode }) { return <><SchemaOrg breadcrumbs={[{ name: "Home", url: "https://filemagic.eu.cc" }, { name: title, url }]} isApp toolName={title} toolDescription={description} url={url} faqs={[{ q: "Does this identify your physical device?", a: "No. Values are browser-reported and may be missing, reduced, or changed." }]} />{children}</>; }
