"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";
function ipv4(s:string){const p=s.split(".");if(p.length!==4)return null;let n=0;for(const x of p){if(!/^(?:0|[1-9]\d{0,2})$/.test(x)||Number(x)>255)return null;n=(n*256+Number(x))>>>0;}return n>>>0;}
function ipstr(n:number){return [n>>>24,(n>>>16)&255,(n>>>8)&255,n&255].join(".");}
function parsePrefix(s:string){if(!/^(?:0|[1-9]\d?)$/.test(s))return null;const n=Number(s);return n<=32?n:null;}
export default function Subnet(){
  const{t}=useI18n();
  const[ip,setIp]=useState("192.168.1.10");
  const[prefix,setPrefix]=useState("24");
  const[copied,setCopied]=useState<string|null>(null);
  const[copyFailed,setCopyFailed]=useState(false);
  const copyTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const copyRequest=useRef(0);
  const resetCopy=()=>{copyRequest.current++;if(copyTimer.current!==null)clearTimeout(copyTimer.current);copyTimer.current=null;setCopied(null);setCopyFailed(false);};
  useEffect(()=>()=>{copyRequest.current++;if(copyTimer.current!==null)clearTimeout(copyTimer.current);},[]);
  const copyValue=async(name:string,value:string)=>{
    const request=++copyRequest.current;
    if(copyTimer.current!==null)clearTimeout(copyTimer.current);
    copyTimer.current=null;setCopied(null);setCopyFailed(false);
    try{
      if(!navigator.clipboard?.writeText)throw Error("clipboard");
      await navigator.clipboard.writeText(value);
      if(request!==copyRequest.current)return;
      setCopied(name);
      copyTimer.current=setTimeout(()=>{if(request===copyRequest.current)setCopied(null);copyTimer.current=null;},1800);
    }catch{if(request===copyRequest.current){setCopied(null);setCopyFailed(true);}}
  };
  const parsed=ipv4(ip),bits=parsePrefix(prefix),valid=parsed!==null&&bits!==null;
  let network=0,broadcast=0,first="",last="",count="";
  if(valid){const mask=bits===0?0:(0xffffffff<<(32-bits))>>>0;network=(parsed!&mask)>>>0;broadcast=(network|(~mask>>>0))>>>0;first=ipstr(network+(bits<31?1:0));last=ipstr(broadcast-(bits<31?1:0));count=bits===32?"1":bits===31?"2":String(2**(32-bits)-2);}
  const rows=[[t("subnet.network"),ipstr(network)],[t("subnet.mask"),valid?ipstr(bits===0?0:(0xffffffff<<(32-bits))>>>0):""],[t("subnet.broadcast"),valid&&bits>=31?"N/A (no directed broadcast)":ipstr(broadcast)],[t("subnet.first"),first],[t("subnet.last"),last],[t("subnet.usable"),count]];
  return <main className="container mx-auto max-w-4xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{t("subnet.title")}</h1><p className="text-gray-600 dark:text-gray-400">{t("subnet.subtitle")}</p><PrivacyBadge localProcessing /></header><section className="rounded-2xl border bg-white p-5 dark:bg-gray-900"><div className="grid gap-4 sm:grid-cols-2"><label className="font-medium">{t("subnet.address")}<input value={ip} onChange={e=>{resetCopy();setIp(e.target.value);}} className="mt-2 block w-full rounded border bg-gray-50 p-3 font-mono dark:bg-gray-800"/></label><label className="font-medium">{t("subnet.prefix")}<input type="text" inputMode="numeric" value={prefix} onChange={e=>{resetCopy();setPrefix(e.target.value);}} aria-describedby="subnet-prefix-help" className="mt-2 block w-full rounded border bg-gray-50 p-3 dark:bg-gray-800"/><span id="subnet-prefix-help" className="mt-1 block text-xs font-normal text-gray-500">Use a whole number from 0 to 32, without a sign or leading zeroes.</span></label></div>{!valid?<p role="alert" className="mt-4 text-red-600">{t("subnet.invalid")}</p>:<><dl className="mt-5 grid gap-3 sm:grid-cols-2">{rows.map(([name,value])=><div key={name} className="flex items-center justify-between gap-3 rounded-lg bg-gray-50 p-3 dark:bg-gray-800"><div className="min-w-0"><dt className="text-sm text-gray-500">{name}</dt><dd className="break-all font-mono font-semibold">{value}</dd></div><button type="button" aria-label={`Copy ${name}`} title={copied===name?"Copied":"Copy"} onClick={()=>void copyValue(name,value)} className="shrink-0 rounded p-2 text-violet-600 hover:bg-white dark:hover:bg-gray-700">{copied===name?<Check className="h-4 w-4"/>:<Copy className="h-4 w-4"/>}</button></div>)}</dl>{copied&&<p role="status" className="sr-only">Copied {copied}</p>}{copyFailed&&<p role="status" className="mt-3 text-sm text-amber-700 dark:text-amber-300">Clipboard access failed. Select the result text above and copy it manually.</p>}{bits===31&&<p className="mt-4 text-sm text-gray-600 dark:text-gray-400">A /31 point-to-point subnet has two usable endpoint addresses and no directed broadcast address (RFC 3021); first and last show both endpoints.</p>}{bits===32&&<p className="mt-4 text-sm text-gray-600 dark:text-gray-400">A /32 is a single-address host route, so it has no separate broadcast address.</p>}</>}</section><div className="mt-10"><RelatedTools currentPath="/ipv4-subnet-calculator" /></div></main>;
}

export {};
