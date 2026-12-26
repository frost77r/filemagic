"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
const pairs:Record<string,string>={A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",0:"-----",1:".----",2:"..---",3:"...--",4:"....-",5:".....",6:"-....",7:"--...",8:"---..",9:"----.",".":".-.-.-",",":"--..--","?":"..--..","'":".----.","!":"-.-.--","/":"-..-.","(":"-.--.",")":"-.--.-","&":".-...",":":"---...",";":"-.-.-.","=":"-...-","+":".-.-.","-":"-....-",'"':".-..-.","$":"...-..-","@":".--.-."};
const reverse=Object.fromEntries(Object.entries(pairs).map(([k,v])=>[v,k])) as Record<string,string>;
export default function MorseCodeConverter(){
  const{t}=useI18n();
  const[mode,setMode]=useState<"encode"|"decode">("encode");
  const[input,setInput]=useState("");
  const conversion=useMemo(()=>{
    if(!input.trim()) return { output:"", invalid:[] as string[] };
    if(mode==="encode"){
      const words=input.trim().split(/\s+/);
      const encoded:string[]=[];
      for(const word of words){
        const letters=Array.from(word.toUpperCase());
        const bad=letters.filter((character)=>!pairs[character]); if(bad.length) return { output:"", invalid:[...new Set(bad)] };
        encoded.push(letters.map((character)=>pairs[character]).join(" "));
      }
      return { output:encoded.join(" / "), invalid:[] as string[] };
    }
    const words=input.trim().split(/\s*\/\s*|\s{3,}/);
    const decoded:string[]=[];
    for(const word of words){
      const trimmed=word.trim();
      // Empty words between separators are meaningful Morse spaces, not empty codes.
      if(!trimmed){decoded.push("");continue;}
      const codes=trimmed.split(/\s+/);
      const bad=codes.filter((code)=>!Object.prototype.hasOwnProperty.call(reverse,code)); if(bad.length) return { output:"", invalid:[...new Set(bad)] };
      decoded.push(codes.map((code)=>reverse[code]).join(""));
    }
    return { output:decoded.join(" "), invalid:[] as string[] };
  },[input,mode]);
  return <main className="container mx-auto max-w-4xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t("morse.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("morse.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="rounded-2xl border bg-white p-5 dark:bg-gray-900"><label className="font-medium">{t("morse.mode")}<select value={mode} onChange={e=>setMode(e.target.value as "encode"|"decode")} className="mt-2 block min-h-11 w-full rounded-lg border bg-gray-50 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800"><option value="encode">{t("morse.encode")}</option><option value="decode">{t("morse.decode")}</option></select></label><div className="mt-4 grid min-w-0 gap-4 md:grid-cols-2"><label className="font-medium min-w-0">{t("morse.input")}<textarea value={input} onChange={e=>setInput(e.target.value)} rows={8} className="mt-2 block min-w-0 w-full rounded-lg border bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800" /></label><label className="font-medium">{t("morse.output")}<textarea readOnly value={conversion.output} rows={8} className="mt-2 block min-w-0 w-full break-words rounded-lg border bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800" /></label></div>{conversion.invalid.length>0&&<p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">{t("morse.invalid")} <span className="font-mono break-all">{conversion.invalid.join(", ")}</span></p>}</section><div className="mt-10"><RelatedTools currentPath="/morse-code-converter" /></div></main>;
}
export {};
