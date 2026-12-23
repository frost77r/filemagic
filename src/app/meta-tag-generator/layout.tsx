import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";

const title = "Meta Tag Generator";
const description = "Generate safe HTML meta and social sharing tags locally in your browser.";
const url = "https://filemagic.eu.cc/meta-tag-generator";

export const metadata: Metadata = { title, description, alternates: { canonical: url } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <><SchemaOrg breadcrumbs={[{ name: "Home", url: "https://filemagic.eu.cc" }, { name: title, url }]} isApp toolName={title} toolDescription={description} url={url} faqs={[{ q: "Does this update my website?", a: "No. It only creates a text snippet locally for you to copy into a site template." }]} />{children}</>;
}
