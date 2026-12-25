"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import PrivacyBadge from "@/components/PrivacyBadge";
import RelatedTools from "@/components/RelatedTools";

type Copy = { title: string; subtitle: string; label: string; show: string; hide: string; clear: string; empty: string; weak: string; low: string; medium: string; strong: string; very: string; characterCount: string; estimate: string; advice: string; repeated: string; sequence: string; common: string; limit: string; };
const copies: Copy[] = [
  { title: "Password Strength Analyzer", subtitle: "Your password is processed only in this page's memory. This page does not save or send it; browser password-manager behavior is controlled by your browser. This transparent heuristic is not a security guarantee and does not query breach databases or claim a real cracking time.", label: "Password", show: "Show", hide: "Hide", clear: "Clear", empty: "Enter a password to analyze.", weak: "Very weak", low: "Weak", medium: "Fair", strong: "Strong", very: "Very strong", characterCount: "Unicode code points", estimate: "Estimated search-space entropy", advice: "Use a longer, unique password or a password manager; avoid repeated and predictable patterns.", repeated: "Repeated character or short-cycle pattern detected.", sequence: "Predictable sequence detected.", common: "Common weak pattern detected.", limit: "Maximum 1,024 Unicode code points. The input was not analyzed.", },
  { title: "密码强度分析", subtitle: "密码仅在本页面内存中处理。本页面不会保存或发送密码；浏览器密码管理器的行为由浏览器控制。这项透明的启发式分析不是安全保证，不会查询泄露数据库，也不会声称真实破解时间。", label: "密码", show: "显示", hide: "隐藏", clear: "清空", empty: "请输入密码以分析。", weak: "很弱", low: "较弱", medium: "一般", strong: "较强", very: "很强", characterCount: "Unicode 码点", estimate: "估算搜索空间熵", advice: "请使用更长且唯一的密码或密码管理器；避免重复和可预测模式。", repeated: "检测到重复字符或短周期重复模式。", sequence: "检测到可预测的顺序模式。", common: "检测到常见的弱密码模式。", limit: "最多 1,024 个 Unicode 码点。未分析该输入。", },
  { title: "パスワード強度分析", subtitle: "パスワードはこのページのメモリ内だけで処理します。このページは保存・送信しませんが、ブラウザーのパスワードマネージャーの動作はブラウザー側で制御されます。この透明なヒューリスティックは安全性を保証せず、漏えいデータベースや実際の解読時間を参照しません。", label: "パスワード", show: "表示", hide: "非表示", clear: "クリア", empty: "分析するパスワードを入力してください。", weak: "非常に弱い", low: "弱い", medium: "普通", strong: "強い", very: "非常に強い", characterCount: "Unicode コードポイント", estimate: "推定探索空間エントロピー", advice: "長く一意のパスワードまたはパスワードマネージャーを使い、繰り返しや予測可能なパターンを避けてください。", repeated: "同じ文字または短い周期の繰り返しを検出しました。", sequence: "予測可能な順序パターンを検出しました。", common: "よくある弱いパターンを検出しました。", limit: "Unicode コードポイントは最大 1,024 個です。入力は分析していません。", },
  { title: "비밀번호 강도 분석", subtitle: "비밀번호는 이 페이지의 메모리에서만 처리합니다. 이 페이지는 저장하거나 전송하지 않지만 브라우저 비밀번호 관리자의 동작은 브라우저가 제어합니다. 이 투명한 추정은 보안을 보장하지 않으며 유출 데이터베이스나 실제 해킹 시간을 조회하지 않습니다.", label: "비밀번호", show: "표시", hide: "숨기기", clear: "지우기", empty: "분석할 비밀번호를 입력하세요.", weak: "매우 약함", low: "약함", medium: "보통", strong: "강함", very: "매우 강함", characterCount: "Unicode 코드 포인트", estimate: "추정 검색 공간 엔트로피", advice: "더 길고 고유한 비밀번호나 비밀번호 관리자를 사용하고 반복·예측 가능한 패턴을 피하세요.", repeated: "반복 문자 또는 짧은 주기 반복 패턴이 감지되었습니다.", sequence: "예측 가능한 순서 패턴이 감지되었습니다.", common: "일반적인 약한 패턴이 감지되었습니다.", limit: "Unicode 코드 포인트는 최대 1,024개입니다. 입력을 분석하지 않았습니다.", },
  { title: "Analizador de contraseñas", subtitle: "La contraseña se procesa solo en la memoria de esta página. Esta página no la guarda ni la envía; el comportamiento del gestor de contraseñas depende del navegador. Esta heurística transparente no garantiza seguridad, no consulta bases de datos de filtraciones ni afirma un tiempo real de descifrado.", label: "Contraseña", show: "Mostrar", hide: "Ocultar", clear: "Borrar", empty: "Introduce una contraseña para analizar.", weak: "Muy débil", low: "Débil", medium: "Aceptable", strong: "Fuerte", very: "Muy fuerte", characterCount: "puntos de código Unicode", estimate: "Entropía estimada del espacio de búsqueda", advice: "Usa una contraseña más larga y única o un gestor; evita patrones repetidos y predecibles.", repeated: "Se detectó un patrón repetido de caracteres o de ciclo corto.", sequence: "Se detectó una secuencia predecible.", common: "Se detectó un patrón débil habitual.", limit: "Máximo 1.024 puntos de código Unicode. No se analizó la entrada.", },
];

function analyze(password: string) {
  const characters = Array.from(password);
  let pool = 0;
  if (/[a-z]/.test(password)) pool += 26;
  if (/[A-Z]/.test(password)) pool += 26;
  if (/\d/.test(password)) pool += 10;
  if (/[^\p{L}\p{N}\s]/u.test(password)) pool += 33;
  if (/[^\x00-\x7F]/.test(password)) pool = Math.max(pool, 100);
  pool = Math.max(pool, 1);
  let entropy = characters.length * Math.log2(pool);
  const repeated = /^(.)\1+$/u.test(password) || [1, 2, 3].some((size) => characters.length >= size * 2 && characters.every((character, index) => character === characters[index % size]));
  const sequence = /(?:0123|1234|abcd|qwer|asdf|9876)/iu.test(password);
  const common = /(?:password|passw0rd|qwerty|admin|letmein|welcome|123456)/iu.test(password);
  if (repeated) entropy = Math.min(entropy, Math.log2(pool) * 2);
  if (sequence) entropy = Math.min(entropy, Math.log2(pool) * 4);
  if (common) entropy = Math.min(entropy, 20);
  const level = entropy < 20 ? 0 : entropy < 35 ? 1 : entropy < 55 ? 2 : entropy < 80 ? 3 : 4;
  return { length: characters.length, entropy, level, repeated, sequence, common };
}

export default function Page() {
  const { locale } = useI18n();
  const copy = copies[({ en: 0, zh: 1, ja: 2, ko: 3, es: 4 } as Record<string, number>)[locale] ?? 0];
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [tooLong, setTooLong] = useState(false);
  const result = useMemo(() => tooLong || !password ? null : analyze(password), [password, tooLong]);
  const levels = [copy.weak, copy.low, copy.medium, copy.strong, copy.very];

  return (
    <main className="container mx-auto max-w-3xl px-4 py-12">
      <header className="mb-8 text-center">
        <h1 className="mb-3 text-4xl font-extrabold">{copy.title}</h1>
        <p className="text-gray-600 dark:text-gray-400">{copy.subtitle}</p>
        <PrivacyBadge localProcessing />
      </header>
      <section className="space-y-4 rounded-2xl border bg-white p-6 dark:bg-gray-900">
        <label className="block font-medium">{copy.label}
          <input type={visible ? "text" : "password"} autoComplete="new-password" value={password} onChange={(event) => { const value = event.target.value; setPassword(value); setTooLong(Array.from(value).length > 1024); }} className="mt-2 block min-h-11 min-w-0 w-full rounded border bg-gray-50 p-3 dark:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900" />
        </label>
        <div className="flex flex-wrap gap-3">
          <button type="button" aria-pressed={visible} onClick={() => setVisible((current) => !current)} className="min-h-11 rounded-sm px-2 text-violet-600 dark:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900">{visible ? copy.hide : copy.show}</button>
          <button type="button" onClick={() => { setPassword(""); setTooLong(false); setVisible(false); }} className="min-h-11 rounded-sm px-2 text-violet-600 dark:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900">{copy.clear}</button>
        </div>
        {tooLong && <p role="alert" className="text-red-600 dark:text-red-400">{copy.limit}</p>}
        {!password && <p className="text-sm text-gray-600 dark:text-gray-400">{copy.empty}</p>}
        {result && <div className="space-y-2 rounded bg-gray-50 p-4 dark:bg-gray-800">
          <p className="text-lg font-semibold">{levels[result.level]}</p>
          <p>{result.length} {copy.characterCount} · ~{Math.floor(result.entropy)} bits ({copy.estimate})</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">{copy.advice}</p>
          {(result.repeated || result.sequence || result.common) && <ul className="list-disc pl-5 text-sm text-amber-700 dark:text-amber-300">{result.repeated && <li>{copy.repeated}</li>}{result.sequence && <li>{copy.sequence}</li>}{result.common && <li>{copy.common}</li>}</ul>}
        </div>}
      </section>
      <div className="mt-10"><RelatedTools currentPath="/password-strength" /></div>
    </main>
  );
}

export {};
