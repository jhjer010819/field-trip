import type { Metadata } from "next";

import { SiteFrame } from "@/components/site-frame";
import { COUPANG_ENABLED } from "@/lib/features";
import { OPERATOR } from "@/lib/operator";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "교외체험학습 서류의 개인정보처리방침입니다.",
  alternates: { canonical: "/privacy/" },
};

const linkClass = "text-indigo-600 underline underline-offset-2";

export default function PrivacyPage() {
  return (
    <SiteFrame>
      <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight">개인정보처리방침</h1>
        <p className="mt-2 text-sm text-slate-500">시행 2026년 11월 8일 · 개정 2026년 12월 9일</p>
        <div className="mt-4 space-y-4 text-sm leading-7 text-slate-700">
          <h2 className="pt-2 font-bold text-slate-900">입력한 내용</h2>
          <p>
            장소 이름, 동반자, 선택한 조건은 브라우저 안에서 문장을 만드는 데만 쓰이며 서버로 보내지 않습니다. 계정,
            연락처, 결제 정보를 받지 않습니다. 브라우저를 닫거나 새로 만들기를 누르면 화면에서 사라집니다.
          </p>

          <h2 className="pt-2 font-bold text-slate-900">방문 분석</h2>
          <p>
            방문 통계를 위해 Google Analytics를 씁니다. Google Analytics는 쿠키로 방문을 구분하고, 연 페이지, 대략적인
            지역, 기기와 브라우저 종류 같은 이용 기록을 Google에 보냅니다. 입력한 장소 이름이나 동반자, 만들어진 문장은
            보내지 않습니다. 브라우저에서 쿠키를 막거나{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" className={linkClass} rel="noopener">
              Google Analytics 차단 부가기능
            </a>
            을 쓰면 수집되지 않습니다.
          </p>

          <h2 className="pt-2 font-bold text-slate-900">광고</h2>
          {COUPANG_ENABLED ? (
            <p>
              문장 결과 아래에는 쿠팡 파트너스 광고가 표시됩니다. 그 영역은 쿠팡이 제공하며, 쿠팡이 쿠키를 사용할 수
              있습니다. 광고를 눌러 구매가 이루어지면 운영자가 쿠팡으로부터 수수료를 받을 수 있습니다.
            </p>
          ) : null}
          <p>
            이 사이트에는 Google AdSense 광고가 표시될 수 있습니다. Google을 포함한 제3자 광고 업체는 쿠키를 사용해,
            이용자가 이 사이트나 다른 사이트를 방문한 기록을 바탕으로 광고를 게재합니다. 맞춤 광고는{" "}
            <a href="https://adssettings.google.com/" className={linkClass} rel="noopener">
              Google 광고 설정
            </a>
            에서 끌 수 있고, 제3자 업체의 맞춤 광고 쿠키는{" "}
            <a href="https://www.aboutads.info/choices/" className={linkClass} rel="noopener">
              www.aboutads.info
            </a>
            에서 끌 수 있습니다. Google이 이 정보를 어떻게 쓰는지는{" "}
            <a href="https://policies.google.com/technologies/partner-sites" className={linkClass} rel="noopener">
              Google 파트너 사이트 데이터 사용 안내
            </a>
            에 나와 있습니다.
          </p>

          <h2 className="pt-2 font-bold text-slate-900">보관과 삭제</h2>
          <p>
            운영자가 이용자에게서 직접 받는 개인 정보가 없으므로 따로 보관하거나 판매하는 정보도 없습니다. 화면에 남은
            문장은 새로 만들기나 새로고침으로 지울 수 있습니다.
          </p>

          <h2 className="pt-2 font-bold text-slate-900">운영자와 문의</h2>
          <p>
            운영:{" "}
            <a href={OPERATOR.url} className={linkClass}>
              {OPERATOR.name}
            </a>
            <br />
            문의:{" "}
            <a href={`mailto:${OPERATOR.email}`} className={linkClass}>
              {OPERATOR.email}
            </a>
          </p>
        </div>
      </article>
    </SiteFrame>
  );
}
