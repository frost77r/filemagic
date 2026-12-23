import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";

const title = "ULID Generator";
const description = "Generate standard uppercase ULIDs locally with secure browser randomness.";
const url = "https://filemagic.eu.cc/ulid-generator";

export const metadata: Metadata = { title, description, alternates: { canonical: url } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><SchemaOrg breadcrumbs={[{ name: "Home", url: "https://filemagic.eu.cc" }, { name: title, url }]} isApp toolName={title} toolDescription={description} url={url} faqs={[{ q: "Are ULIDs guaranteed unique?", a: "No. They use secure browser randomness, but no random identifier can be promised globally unique." }]} />{children}</>;
}
