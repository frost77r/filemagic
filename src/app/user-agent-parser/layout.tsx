import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";

const title = "User-Agent Parser";
const description = "Interpret a pasted User-Agent string with limited local heuristics; no browser data is collected.";
const url = "https://filemagic.eu.cc/user-agent-parser";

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
          { q: "Does this collect my browser User-Agent automatically?", a: "No. You must paste the text yourself; the tool only processes that input locally." },
          { q: "Can a User-Agent identify a person or device securely?", a: "No. User-Agent strings are user-controlled and these limited heuristics are not authentication or fingerprinting." },
        ]}
      />
      {children}
    </>
  );
}
