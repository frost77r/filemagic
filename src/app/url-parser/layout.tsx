import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";

const title = "URL Parser";
const description = "Parse an absolute URL locally into its components and query parameters without opening it.";
const url = "https://filemagic.eu.cc/url-parser";

export const metadata: Metadata = { title, description, alternates: { canonical: url } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SchemaOrg
        breadcrumbs={[{ name: "Home", url: "https://filemagic.eu.cc" }, { name: title, url }]}
        isApp
        toolName={title}
        toolDescription={description}
        url={url}
        faqs={[
          { q: "Does this open or request the URL?", a: "No. It uses the browser URL standard API locally and never fetches, pings, or navigates to the address." },
          { q: "Are repeated query parameters preserved?", a: "Yes. Each query entry is displayed in order, including repeated keys and empty values." },
        ]}
      />
      {children}
    </>
  );
}
