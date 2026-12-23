import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";
const title = "Email Normalizer";
const description = "Normalize email address whitespace and domain casing locally in your browser.";
const url = "https://filemagic.eu.cc/email-normalizer";
export const metadata: Metadata = { title, description, alternates: { canonical: url } };
export default function Layout({ children }: { children: React.ReactNode }) { return <><SchemaOrg breadcrumbs={[{ name: "Home", url: "https://filemagic.eu.cc" }, { name: title, url }]} isApp toolName={title} toolDescription={description} url={url} faqs={[{ q: "Does this verify delivery?", a: "No. It performs only local syntax checks and does not contact mail servers." }]} />{children}</>; }
