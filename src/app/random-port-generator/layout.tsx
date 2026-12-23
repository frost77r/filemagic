import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";
const title = "Random Port Generator";
const description = "Generate random candidate TCP or UDP port numbers from a configurable range.";
const url = "https://filemagic.eu.cc/random-port-generator";
export const metadata: Metadata = { title, description, alternates: { canonical: url } };
export default function Layout({ children }: { children: React.ReactNode }) { return <><SchemaOrg breadcrumbs={[{ name: "Home", url: "https://filemagic.eu.cc" }, { name: title, url }]} isApp toolName={title} toolDescription={description} url={url} faqs={[{ q: "Does this check whether a port is available?", a: "No. Generated numbers are candidates only; this tool does not check local usage, reachability, registration, or firewall rules." }]} />{children}</>; }
