import Link from "next/link";

import { OPERATOR } from "@/lib/operator";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <nav className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 py-8 text-sm text-slate-500">
        <Link href="/about" className="hover:text-slate-800">
          소개
        </Link>
        <a href="https://mymallow.cloud/quiz/" className="hover:text-slate-800">
          퀴즈
        </a>
        <Link href="/privacy" className="hover:text-slate-800">
          개인정보처리방침
        </Link>
        <Link href="/terms" className="hover:text-slate-800">
          이용약관
        </Link>
        <a href={OPERATOR.contactUrl} className="hover:text-slate-800">
          문의
        </a>
      </nav>
      <p className="pb-8 text-center text-xs text-slate-400">
        운영{" "}
        <a href={OPERATOR.url} className="hover:text-slate-700">
          {OPERATOR.name}
        </a>{" "}
        · {OPERATOR.email}
      </p>
    </footer>
  );
}
