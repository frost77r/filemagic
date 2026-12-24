import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";
const title="String Obfuscator";const description="Create reversible text representations locally; this is not encryption.";const url="https://filemagic.eu.cc/string-obfuscator";
export const metadata:Metadata={title:`${title} | FileMagic`,description,alternates:{canonical:url}};
export default function Layout({children}:{children:React.ReactNode}){return <><SchemaOrg isApp toolName={title} toolDescription={description} url={url} breadcrumbs={[{name:"Home",url:"https://filemagic.eu.cc"},{name:title,url}]}/>{children}</>}
