import { Metadata } from "next";

export const metadata: Metadata = {
  title: "JSON Formatter - Prettify, Minify & Validate JSON Online | FileMagic",
  description: "Format, beautify, minify, and validate your JSON data instantly. Support for file uploads and direct text input. Secure browser-based processing.",
  keywords: ["json formatter", "json beautifier", "json minifier", "json validator", "pretty print json", "online json tool"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
