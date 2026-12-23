import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";
const title = "Percentage Calculator";
const description = "Calculate a percentage of a value, compare a value to a total, or find percentage change.";
const url = "https://filemagic.eu.cc/percentage-calculator";
export const metadata: Metadata = { title, description, alternates: { canonical: url } };
export default function Layout({ children }: { children: React.ReactNode }) { return <><SchemaOrg breadcrumbs={[{ name: "Home", url: "https://filemagic.eu.cc" }, { name: title, url }]} isApp toolName={title} toolDescription={description} url={url} faqs={[{ q: "Is percentage change the same as percentage points?", a: "No. Percentage change is relative to a starting value; percentage points describe the arithmetic difference between two percentages." }]} />{children}</>; }
