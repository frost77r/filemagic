import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";

const title = "IPv4 Address Converter";
const description = "Convert IPv4 dotted-decimal addresses and unsigned 32-bit integers locally using network byte order.";
const url = "https://filemagic.eu.cc/ipv4-converter";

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
          { q: "What byte order does the conversion use?", a: "It uses network byte order: the first IPv4 octet is the most significant byte." },
          { q: "Does this determine whether an address is public or safe?", a: "No. It only converts representations and does not assess routing, reachability, subnet, or security properties." },
        ]}
      />
      {children}
    </>
  );
}
