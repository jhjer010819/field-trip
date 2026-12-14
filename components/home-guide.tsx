import Link from "next/link";

/** Plain explanation below the generator, so the home page has text search engines can read. */
export function HomeGuide() {
  return (
    <section className="mt-8 space-y-5 rounded-3xl border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-600 sm:p-7">
      <div>
        <h2 className="mb-2 text-base font-bold text-slate-900">무료 교외체험학습 문장 생성기 사용법</h2>
        <ol className="list-decimal space-y-1 pl-5">
          <li>신청서, 보고서, 또는 둘 다 중에서 만들 문서를 고릅니다.</li>
          <li>아이 학년을 고르고 체험 활동을 최대 4개까지 담습니다. 에버랜드에서 놀이기구와 동물 관찰, 크리스마스 축제를 함께 고르는 것처럼 카테고리를 섞어서 골라도 됩니다.</li>
          <li>목록에 없는 그날만의 일(예: 판다 보기)은 “직접 추가할 활동”에 적으면 문장에 함께 들어갑니다.</li>
          <li>장소와 동반자를 적고 생성 버튼을 누르면 제출용 문장이 나옵니다. 장소와 동반자는 비워 두어도 됩니다.</li>
          <li>칸마다 있는 복사 버튼으로 학교 서식이나 나이스(NEIS) 입력란에 붙여넣습니다.</li>
        </ol>
      </div>
      <div>
        <h2 className="mb-2 text-base font-bold text-slate-900">학년에 맞춰 문장이 달라집니다</h2>
        <p>
          저학년(1~2학년)은 아이가 직접 해 보고 느낀 점을 쉬운 말로 적은 일기 같은 문장이 나옵니다. 고학년(3~6학년)은 과학·사회·실과
          같은 교과와 연결한 활동 계획과, 수업에서 배운 개념을 현장에서 확인한 내용을 담은 보고서 문장이 나옵니다.
        </p>
      </div>
      <div>
        <h2 className="mb-2 text-base font-bold text-slate-900">회원가입 없이 무료로 씁니다</h2>
        <p>
          로그인이나 설치 없이 브라우저에서 바로 쓸 수 있고, 입력한 장소와 문장은 서버로 보내거나 저장하지 않습니다. 만들어진 문장은
          초안이니, 아이와 다녀온 이야기를 한두 줄 덧붙여 제출하면 더 좋습니다. 자세한 내용은{" "}
          <Link href="/about/" className="font-semibold text-indigo-600 underline underline-offset-2">
            서비스 소개
          </Link>
          에서 볼 수 있습니다.
        </p>
      </div>
    </section>
  );
}
