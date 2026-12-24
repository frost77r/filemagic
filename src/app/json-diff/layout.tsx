import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";

const title = "JSON Diff";
const description = "Compare two JSON documents locally and inspect structural changes.";
const url = "https://filemagic.eu.cc/json-diff";
export const metadata: Metadata = { title: `${title} | FileMagic`, description, alternates: { canonical: url } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <><SchemaOrg isApp toolName={title} toolDescription={description} url={url} breadcrumbs={[{ name: "Home", url: "https://filemagic.eu.cc" }, { name: title, url }]} />{children}</>;
}
