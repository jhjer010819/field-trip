import type { ReactNode } from "react";

import { RelatedFooter } from "@/components/related-footer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function SiteFrame({ children, related = false }: { children: ReactNode; related?: boolean }) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-[#f8fafc] text-slate-900">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {children}
        {related ? <RelatedFooter /> : null}
      </main>
      <SiteFooter />
    </div>
  );
}
