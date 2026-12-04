// related.json을 불러오지 못할 때 보여 주는 기본 목록. 평소에는 https://mymallow.cloud/tools/related.json 의 최신 내용으로 바뀐다.
import type { RelatedEntry } from "@/components/related-footer";

export const RELATED_FALLBACK: RelatedEntry = {
  "relatedTools": [
    {
      "title": "초등 시간표",
      "url": "https://timetable.mymallow.cloud/",
      "thumb": "https://mymallow.cloud/images/tools/timetable-thumb.png",
      "desc": "아이 하루 시간표를 짜는 도구입니다."
    },
    {
      "title": "초등 입학·학년 계산기",
      "url": "https://mymallow.cloud/tools/chodeung-iphak/",
      "thumb": "https://mymallow.cloud/images/tools/chodeung-iphak-thumb.png",
      "desc": "생년월일로 입학 연도와 지금 학년을 바로 확인합니다."
    }
  ],
  "relatedPosts": [
    {
      "title": "아이 스마트폰이 걱정될 때, 부모가 먼저 해볼 수 있는 자가진단",
      "url": "https://mymallow.cloud/blog/ai-seumateupon-gwaijon-bumo-jagajindan/",
      "thumb": "https://mymallow.cloud/images/smartphone-overdependence.jpg",
      "desc": "초등 저학년 아이를 둔 부모가 스마트쉼센터 유아동 관찰자 척도로 과의존을 가늠하는 방법과, 결과 단계의 의미, 무료 상담 연락처를 적어 두었습니다.",
      "meta": "생활정보 · 2026.12.04"
    },
    {
      "title": "아이 있는 집에서 닌텐도 스위치 온라인 패밀리 플랜을 고르기 전에",
      "url": "https://mymallow.cloud/blog/nintendo-switch-online-paemilli-peullaen/",
      "thumb": "https://mymallow.cloud/images/nso-family-plan.jpg",
      "desc": "닌텐도 스위치 온라인 패밀리 플랜의 요금과 최대 인원, 그리고 한국에서는 아이 어카운트로 서비스를 쓸 수 없다는 공식 기준을 아이 있는 집의 시선으로 풀어 썼습니다.",
      "meta": "IT · 2026.12.04"
    },
    {
      "title": "초등학생 아들과 닌텐도 스위치, 보호자 설정부터 켜 두기",
      "url": "https://mymallow.cloud/blog/switch-bohoja-seoljeong/",
      "thumb": "https://mymallow.cloud/images/switch-parental-controls.jpg",
      "desc": "초등 저학년 아이와 닌텐도 스위치, 스위치 2를 함께 쓸 때 무료 앱 Nintendo Switch Parental Controls로 하루 플레이 시간과 연령, 대화 범위를 정해 두는 방법을 공식 안내를 바탕으로 정리했습니다.",
      "meta": "IT · 2026.12.04"
    },
    {
      "title": "육아휴직 급여 신청 자격 요건 총정리, 직장인 부모가 신청 전 꼭 확인할 3가지 조건",
      "url": "https://mymallow.cloud/blog/yukahyujik-geubyeo-sincheong-jagyeok-yogeon/",
      "thumb": "https://mymallow.cloud/images/parental-leave-benefit.jpg",
      "desc": "2026년 기준으로 육아휴직 급여의 지급 요건과 월별 상한·하한, 사후지급금 폐지, 부모 함께 육아휴직제, 신청 기한과 방법을 고용노동부와 고용24 공식 자료로 정리했습니다.",
      "meta": "정부혜택 · 2026.11.27"
    }
  ]
};
