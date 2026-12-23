import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";

const title = "Chmod Permission Calculator";
const description = "Calculate Unix file permissions and convert between octal and symbolic chmod modes.";
const url = "https://filemagic.eu.cc/chmod-calculator";
export const metadata: Metadata = { title, description, alternates: { canonical: url } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><SchemaOrg breadcrumbs={[{ name: "Home", url: "https://filemagic.eu.cc" }, { name: title, url }]} isApp toolName={title} toolDescription={description} url={url} faqs={[{ q: "What does chmod 755 mean?", a: "It grants read, write, and execute permissions to the owner, and read and execute permissions to the group and others." }, { q: "Does this tool change file permissions?", a: "No. It only calculates and displays a chmod mode; it never runs commands." }]} />{children}</>;
}
