import { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";
export const metadata: Metadata = { title: "SQL Formatter | FileMagic", description: "Format SQL locally in your browser without executing it.", alternates: { canonical: "https://filemagic.eu.cc/sql-formatter" } };
export default function Layout({ children }: { children: React.ReactNode }) { return <><SchemaOrg isApp toolName="SQL Formatter" toolDescription="Format SQL locally in your browser without executing it." url="https://filemagic.eu.cc/sql-formatter" breadcrumbs={[{name:"Home",url:"https://filemagic.eu.cc"},{name:"SQL Formatter",url:"https://filemagic.eu.cc/sql-formatter"}]} />{children}</>; }
