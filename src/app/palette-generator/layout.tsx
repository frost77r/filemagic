import { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";

const title = "Palette Generator";
const description = "Generate a local, reusable color palette from a HEX color.";
export const metadata: Metadata = { title, description, alternates: { canonical: "https://filemagic.eu.cc/palette-generator" } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <><SchemaOrg breadcrumbs={[{ name: "Home", url: "https://filemagic.eu.cc" }, { name: title, url: "https://filemagic.eu.cc/palette-generator" }]} isApp toolName={title} toolDescription={description} url="https://filemagic.eu.cc/palette-generator" faqs={[]} />{children}</>;
}
