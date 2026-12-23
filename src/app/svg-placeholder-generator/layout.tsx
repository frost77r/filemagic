import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";

const title = "SVG Placeholder Generator";
const description = "Create safe self-contained SVG placeholder images locally in your browser.";
const url = "https://filemagic.eu.cc/svg-placeholder-generator";
export const metadata: Metadata = { title, description, alternates: { canonical: url } };
export default function Layout({ children }: { children: React.ReactNode }) { return <><SchemaOrg breadcrumbs={[{ name: "Home", url: "https://filemagic.eu.cc" }, { name: title, url }]} isApp toolName={title} toolDescription={description} url={url} faqs={[{ q: "Does the SVG contain external content?", a: "No. The generated fixed template contains only a background rectangle and text." }]} />{children}</>; }
