"use client";
import { useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

const M: Record<string, string[]> = {
  title:["Math Expression Calculator","数学表达式计算器","수학 표현식 계산기","수학 표현식 계산기","Calculadora de expresiones"],
  subtitle:["Evaluate expressions locally. Trigonometric functions use radians; results use IEEE-754 floating-point approximation.","在本地计算表达式。三角函数使用弧度；结果采用 IEEE-754 浮点近似。","式をローカルで計算します。三角関数はラジアンを使用し、結果は IEEE-754 浮動小数点の近似値です。","표현식을 로컬에서 계산합니다. 삼각 함수는 라디안을 사용하며 결과는 IEEE-754 부동소수점 근사입니다.","Evalúa expresiones localmente. Las funciones trigonométricas usan radianes; los resultados son aproximaciones IEEE-754."],
  expression:["Expression","表达式","표현식","표현식","Expresión"], calculate:["Calculate","计算","계산","계산","Calcular"], result:["Result","结果","결과","결과","Resultado"], clear:["Clear","清空","지우기","지우기","Borrar"], example:["Example","示例","예시","예시","Ejemplo"], copy:["Copy result","复制结果","결과 복사","결과 복사","Copiar resultado"], copied:["Copied.","已复制。","복사했습니다.","복사했습니다.","Copiado."], clipboard:["Clipboard unavailable; select the result manually.","剪贴板不可用；请手动选择结果。","클립보드를 사용할 수 없습니다. 결과를 직접 선택하세요.","클립보드를 사용할 수 없습니다. 결과를 직접 선택하세요.","Portapapeles no disponible; selecciona el resultado manualmente."], hint:["Operators: + − * / ^, parentheses; functions sqrt, abs, sin, cos, tan, log (base 10), ln; constants pi and e. Power is right-associative; -2^2 means -(2^2).","运算符：+ − * / ^、括号；函数 sqrt、abs、sin、cos、tan、log（底数 10）、ln；常量 pi、e。幂运算右结合；-2^2 表示 -(2^2)。","연산자: + − * / ^, 괄호; 함수 sqrt, abs, sin, cos, tan, log(밑 10), ln; 상수 pi, e. 거듭제곱은 오른쪽 결합이며 -2^2는 -(2^2)입니다.","연산자: + − * / ^, 괄호; 함수 sqrt, abs, sin, cos, tan, log(밑 10), ln; 상수 pi, e. 거듭제곱은 오른쪽 결합이며 -2^2는 -(2^2)입니다.","Operadores: + − * / ^, paréntesis; funciones sqrt, abs, sin, cos, tan, log (base 10), ln; constantes pi y e. Potencia asociativa a la derecha; -2^2 significa -(2^2)."], error:["Invalid expression or undefined/non-finite result.","表达式无效，或结果未定义/非有限。","잘못된 표현식이거나 결과가 정의되지 않거나 유한하지 않습니다.","잘못된 표현식이거나 결과가 정의되지 않거나 유한하지 않습니다.","Expresión no válida o resultado indefinido/no finito."],
};
function evaluateExpression(source: string): number {
 if(source.length>256) throw Error();
 const tokens=source.match(/\s*(?:(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|[A-Za-z]+|[()+\-*/^])\s*/g)??[];
 if(!tokens.length || tokens.join("").trim()!==source.trim() || tokens.length>128) throw Error();
 const t=tokens.map(x=>x.trim()); let i=0, depth=0;
 const peek=()=>t[i]; const take=()=>t[i++];
 function expr(min=0):number {
  if(++depth>32) throw Error();
  let a:number; const x=take();
  if(x==="+") a=expr(25); else if(x==="-") a=-expr(25);
  else if(x==="("){a=expr();if(take()!==")")throw Error();}
  else if(x && /^(?:\d|\.)/.test(x)){a=Number(x);if(!Number.isFinite(a))throw Error();}
  else if(x && /^[A-Za-z]+$/.test(x)){const name=x.toLowerCase();if(name==="pi")a=Math.PI;else if(name==="e")a=Math.E;else {if(take()!=="(")throw Error();const v=expr();if(take()!==")")throw Error();const f:Record<string,(n:number)=>number>={sqrt:Math.sqrt,abs:Math.abs,sin:Math.sin,cos:Math.cos,tan:Math.tan,log:Math.log10,ln:Math.log};if(!f[name])throw Error();a=f[name](v);}}
  else throw Error();
  while(i<t.length){const op=peek();const prec=op==="+"||op==="-"?10:op==="*"||op==="/"?20:op==="^"?30:-1;if(prec<min)break;take();const b=expr(prec+(op==="^"?0:1));if(op==="+")a+=b;else if(op==="-")a-=b;else if(op==="*")a*=b;else if(op==="/"){if(b===0)throw Error();a/=b;}else a=Math.pow(a,b);}
  depth--;if(!Number.isFinite(a))throw Error();return a;
 }
 const value=expr();if(i!==t.length)throw Error();return value;
}
export default function Page(){const {locale}=useI18n();const l=({en:0,zh:1,ja:2,ko:3,es:4} as Record<string,number>)[locale]??0;const s=(k:string)=>M[k][l];const [input,setInput]=useState("");const [out,setOut]=useState("");const [error,setError]=useState(false);const [status,setStatus]=useState("");
 function calc(v=input){setStatus("");try{const n=evaluateExpression(v);setOut(Object.is(n,-0)?"0":String(Number(n.toPrecision(12))));setError(false);}catch{setOut("");setError(true);}}
 async function copy(){try{await navigator.clipboard.writeText(out);setStatus(s("copied"));}catch{setStatus(s("clipboard"));}}
 return <main className="container mx-auto max-w-3xl px-4 py-12"><header className="mb-8 text-center"><h1 className="mb-3 text-4xl font-extrabold">{s("title")}</h1><p className="text-gray-600 dark:text-gray-400">{s("subtitle")}</p><PrivacyBadge localProcessing/></header><section className="space-y-4 rounded-2xl border bg-white p-6 dark:bg-gray-900"><label className="block">{s("expression")}<input value={input} maxLength={256} onChange={e=>{setInput(e.target.value);setOut("");setError(false);setStatus("");}} onKeyDown={e=>{if(e.key==="Enter")calc();}} className="mt-2 block w-full rounded border bg-gray-50 p-3 font-mono dark:bg-gray-800" placeholder="sqrt(9) + 2^3"/></label><p className="text-sm text-gray-500">{s("hint")}</p><div className="flex flex-wrap gap-3"><button type="button" onClick={()=>calc()} className="rounded-full bg-violet-600 px-5 py-2 text-white">{s("calculate")}</button><button type="button" onClick={()=>{setInput("");setOut("");setError(false);setStatus("");}} className="rounded-full bg-gray-100 px-5 py-2 dark:bg-gray-800">{s("clear")}</button><button type="button" onClick={()=>{setInput("sqrt(9) + 2^3");setOut("");setError(false);}} className="rounded-full bg-gray-100 px-5 py-2 dark:bg-gray-800">{s("example")}</button></div>{error&&<p role="alert" className="text-red-600">{s("error")}</p>}{out&&<div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800"><p className="text-sm text-gray-500">{s("result")}</p><output className="break-all font-mono text-xl">{out}</output><button type="button" onClick={()=>void copy()} className="ml-4 text-violet-600">{s("copy")}</button></div>}{status&&<p role="status" className="text-violet-600">{status}</p>}</section><div className="mt-10"><RelatedTools currentPath="/math-expression-calculator"/></div></main>;
}
export {};
