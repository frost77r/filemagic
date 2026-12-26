"use client";

import { useRef, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

const messages = {
  title: ["Math Expression Calculator", "数学表达式计算器", "数学式計算機", "수학 표현식 계산기", "Calculadora de expresiones"],
  subtitle: [
    "Evaluate expressions locally. Trigonometric functions use radians; results are IEEE-754 floating-point approximations.",
    "在本地计算表达式。三角函数使用弧度；结果是 IEEE-754 浮点近似值。",
    "式をローカルで計算します。三角関数はラジアンを使用し、結果は IEEE-754 浮動小数点の近似値です。",
    "표현식을 로컬에서 계산합니다. 삼각 함수는 라디안을 사용하며 결과는 IEEE-754 부동소수점 근사입니다.",
    "Evalúa expresiones localmente. Las funciones trigonométricas usan radianes; los resultados son aproximaciones de coma flotante IEEE-754.",
  ],
  expression: ["Expression", "表达式", "式", "표현식", "Expresión"],
  calculate: ["Calculate", "计算", "計算", "계산", "Calcular"],
  result: ["Result", "结果", "結果", "결과", "Resultado"],
  clear: ["Clear", "清空", "クリア", "지우기", "Borrar"],
  example: ["Example", "示例", "例", "예시", "Ejemplo"],
  copy: ["Copy result", "复制结果", "結果をコピー", "결과 복사", "Copiar resultado"],
  copied: ["Copied.", "已复制。", "コピーしました。", "복사했습니다.", "Copiado."],
  clipboard: [
    "Clipboard unavailable; select the result manually.",
    "剪贴板不可用；请手动选择结果。",
    "クリップボードを利用できません。結果を手動で選択してください。",
    "클립보드를 사용할 수 없습니다. 결과를 직접 선택하세요.",
    "El portapapeles no está disponible; selecciona el resultado manualmente.",
  ],
  hint: [
    "Operators: + - * / ^ and parentheses. Functions: sqrt, abs, sin, cos, tan, log (base 10), ln. Constants: pi and e. Powers are right-associative; -2^2 means -(2^2).",
    "运算符：+ - * / ^ 和括号。函数：sqrt、abs、sin、cos、tan、log（底数 10）、ln。常量：pi、e。幂运算右结合；-2^2 表示 -(2^2)。",
    "演算子：+ - * / ^ と括弧。関数：sqrt、abs、sin、cos、tan、log（底10）、ln。定数：pi、e。べき乗は右結合で、-2^2 は -(2^2) です。",
    "연산자: + - * / ^ 및 괄호. 함수: sqrt, abs, sin, cos, tan, log(밑 10), ln. 상수: pi, e. 거듭제곱은 오른쪽 결합이며 -2^2는 -(2^2)입니다.",
    "Operadores: + - * / ^ y paréntesis. Funciones: sqrt, abs, sin, cos, tan, log (base 10), ln. Constantes: pi y e. La potencia es asociativa por la derecha; -2^2 significa -(2^2).",
  ],
  error: [
    "Invalid expression or undefined/non-finite result.",
    "表达式无效，或结果未定义/不是有限数。",
    "式が無効、または結果が未定義か有限数ではありません。",
    "잘못된 표현식이거나 결과가 정의되지 않았거나 유한하지 않습니다.",
    "Expresión no válida o resultado indefinido/no finito.",
  ],
} as const;

type MessageKey = keyof typeof messages;

function evaluateExpression(source: string): number {
  if (source.length > 256) throw new Error("Expression too long");

  const tokens: string[] = [];
  let position = 0;
  while (position < source.length) {
    if (/\s/.test(source[position])) {
      position += 1;
      continue;
    }
    const match = source.slice(position).match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|^[A-Za-z]+|^[()+\-*/^]/);
    if (!match) throw new Error("Unexpected token");
    tokens.push(match[0]);
    position += match[0].length;
    if (tokens.length > 128) throw new Error("Too many tokens");
  }
  if (tokens.length === 0) throw new Error("Empty expression");

  let index = 0;
  const peek = () => tokens[index];
  const take = () => tokens[index++];
  const finite = (value: number) => {
    if (!Number.isFinite(value)) throw new Error("Non-finite result");
    return value;
  };

  function parseExpression(minPrecedence = 0): number {
    let left = parsePrefix();
    while (index < tokens.length) {
      const operator = peek();
      const precedence = operator === "+" || operator === "-" ? 10
        : operator === "*" || operator === "/" ? 20
          : operator === "^" ? 30 : -1;
      if (precedence < minPrecedence) break;
      take();
      const right = parseExpression(operator === "^" ? precedence : precedence + 1);
      if (operator === "+") left += right;
      else if (operator === "-") left -= right;
      else if (operator === "*") left *= right;
      else if (operator === "/") {
        if (right === 0) throw new Error("Division by zero");
        left /= right;
      } else {
        left = Math.pow(left, right);
      }
      finite(left);
    }
    return finite(left);
  }

  function parsePrefix(): number {
    const token = take();
    if (token === "+") return parseExpression(25);
    if (token === "-") return finite(-parseExpression(25));
    if (token === "(") {
      const value = parseExpression();
      if (take() !== ")") throw new Error("Missing parenthesis");
      return value;
    }
    if (token && /^(?:\d|\.)/.test(token)) return finite(Number(token));
    if (!token || !/^[A-Za-z]+$/.test(token)) throw new Error("Unexpected token");

    const name = token.toLowerCase();
    if (name === "pi") return Math.PI;
    if (name === "e") return Math.E;
    const functionNames = ["sqrt", "abs", "sin", "cos", "tan", "log", "ln"];
    if (!functionNames.includes(name) || take() !== "(") throw new Error("Unknown function");
    const argument = parseExpression();
    if (take() !== ")") throw new Error("Missing parenthesis");
    if (name === "sqrt" && argument < 0) throw new Error("Invalid square root");
    if ((name === "log" || name === "ln") && argument <= 0) throw new Error("Invalid logarithm");
    if (name === "tan" && Math.abs(Math.cos(argument)) < 1e-12) throw new Error("Tangent undefined");
    const value = name === "sqrt" ? Math.sqrt(argument)
      : name === "abs" ? Math.abs(argument)
        : name === "sin" ? Math.sin(argument)
          : name === "cos" ? Math.cos(argument)
            : name === "tan" ? Math.tan(argument)
              : name === "log" ? Math.log10(argument) : Math.log(argument);
    return finite(value);
  }

  const value = parseExpression();
  if (index !== tokens.length) throw new Error("Unexpected token");
  return value;
}

export default function Page() {
  const { locale } = useI18n();
  const languageIndex = ({ en: 0, zh: 1, ja: 2, ko: 3, es: 4 } as Record<string, number>)[locale] ?? 0;
  const text = (key: MessageKey) => messages[key][languageIndex];
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [hasError, setHasError] = useState(false);
  const [status, setStatus] = useState("");
  const copyRequest = useRef(0);

  function invalidateCopy() {
    copyRequest.current += 1;
    setStatus("");
  }

  function calculate(value = input) {
    invalidateCopy();
    try {
      const result = evaluateExpression(value);
      setOutput(Object.is(result, -0) ? "0" : String(Number(result.toPrecision(12))));
      setHasError(false);
    } catch {
      setOutput("");
      setHasError(true);
    }
  }

  async function copyResult() {
    const request = ++copyRequest.current;
    const value = output;
    setStatus("");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(value);
      if (request === copyRequest.current) setStatus(text("copied"));
    } catch {
      if (request === copyRequest.current) setStatus(text("clipboard"));
    }
  }

  return (
    <main className="container mx-auto max-w-3xl px-4 py-12">
      <header className="mb-8 text-center">
        <h1 className="mb-3 text-4xl font-extrabold">{text("title")}</h1>
        <p className="text-gray-600 dark:text-gray-400">{text("subtitle")}</p>
        <PrivacyBadge localProcessing />
      </header>
      <section className="space-y-4 rounded-2xl border bg-white p-6 dark:bg-gray-900">
        <label className="block font-medium">
          {text("expression")}
          <input
            value={input}
            onChange={(event) => { setInput(event.target.value); setOutput(""); setHasError(false); invalidateCopy(); }}
            onKeyDown={(event) => { if (event.key === "Enter") calculate(); }}
            className="mt-2 block min-h-11 w-full rounded border bg-gray-50 p-3 font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800"
            placeholder="sqrt(9) + 2^3"
          />
        </label>
        <p className="text-sm text-gray-500 dark:text-gray-400">{text("hint")}</p>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => calculate()} className="min-h-11 rounded-full bg-violet-600 px-5 py-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900">{text("calculate")}</button>
          <button type="button" onClick={() => { invalidateCopy(); setInput(""); setOutput(""); setHasError(false); }} className="min-h-11 rounded-full bg-gray-100 px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800">{text("clear")}</button>
          <button type="button" onClick={() => { invalidateCopy(); setInput("sqrt(9) + 2^3"); setOutput(""); setHasError(false); }} className="min-h-11 rounded-full bg-gray-100 px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 dark:bg-gray-800">{text("example")}</button>
        </div>
        {hasError && <p role="alert" className="text-red-600 dark:text-red-400">{text("error")}</p>}
        {output && <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">{text("result")}</p>
          <output aria-live="polite" aria-atomic="true" className="break-all font-mono text-xl">{output}</output>
          <button type="button" onClick={() => void copyResult()} className="ml-0 mt-2 inline-flex min-h-11 items-center px-2 text-violet-600 dark:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 sm:ml-4 sm:mt-0">{text("copy")}</button>
        </div>}
        {status && <p role="status" aria-live="polite" className="text-violet-600 dark:text-violet-300">{status}</p>}
      </section>
      <div className="mt-10"><RelatedTools currentPath="/math-expression-calculator" /></div>
    </main>
  );
}

export {};
