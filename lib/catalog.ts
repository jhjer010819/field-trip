export type DocKind = "set" | "application" | "report";
export type GradeBand = "lower" | "upper";

export interface PurposeCopy {
  id: string;
  label: string;
  icon: string;
}

export interface Category {
  id: string;
  label: string;
  icon: string;
  fallbackPlace: string;
  purposes: PurposeCopy[];
}

function purpose(id: string, label: string, icon: string): PurposeCopy {
  return { id, label, icon };
}

export const categories: Category[] = [
  {
    id: "museum",
    label: "박물관·미술관·과학관·체험관",
    icon: "landmark",
    fallbackPlace: "전시관",
    purposes: [
      purpose("science-exhibit", "체험형 전시를 통한 과학교과 관련 호기심 고취", "flask"),
      purpose("art-view", "다양한 예술 작품 관람을 통한 미적 감수성 함양", "palette"),
      purpose("dino-bio", "공룡 및 생물 다양성 관찰 활동", "bone"),
      purpose("space", "우주·천문 관련 관찰 및 탐구 활동", "rocket"),
      purpose("career", "직업 체험관 탐방을 통한 진로 탐색 체험", "briefcase"),
      purpose("artifacts", "시대별 역사 유물 직접 관찰 및 역사적 안목 함양", "scroll"),
      purpose("craft", "전통 공예 및 민속품 체험을 통한 향토 문화 이해", "flower"),
      purpose("robot-ai", "로봇·AI 등 미래 첨단 기술 전시 관람 및 과학적 탐구", "bot"),
    ],
  },
  {
    id: "nature",
    label: "자연 탐방·생태·캠핑·농장",
    icon: "trees",
    fallbackPlace: "체험 장소",
    purposes: [
      purpose("forest", "숲 체험 및 동식물 생태 관찰", "trees"),
      purpose("camping", "야외 캠핑 활동을 통한 자립심 및 환경 적응력 향상", "tent"),
      purpose("farm-village", "농촌/어촌 체험 활동을 통한 먹거리의 소중함 체득", "apple"),
      purpose("ocean", "해양 생물 관찰 및 환경 보호의 중요성 배우기", "droplets"),
      purpose("arboretum", "수목원·식물원 탐방을 통한 다양한 식물 생태 관찰", "leaf"),
      purpose("harvest", "농산물(고구마/감귤/딸기 등) 직접 수확 체험", "wheat"),
      purpose("animal-care", "승마 및 동물 먹이주기 체험을 통한 생명 존중 태도 형성", "paw"),
      purpose("stars", "야간 별자리 관측 및 밤하늘 자연 현상 탐구", "moon"),
    ],
  },
  {
    id: "travel",
    label: "국내·해외 가족 여행",
    icon: "plane",
    fallbackPlace: "여행지",
    purposes: [
      purpose("local-food", "현지 대표 음식 및 지역 특산물 식문화 체험", "utensils"),
      purpose("transit", "현지 대중교통(전철/버스/배 등) 이용 및 이동 체험", "bus"),
      purpose("language", "외국어 및 간단한 현지 표현 실생활 활용해 보기", "languages"),
      purpose("culture-diff", "다른 지역/국가의 생활 모습과 문화적 차이 이해", "globe"),
      purpose("heritage", "해외·타지역 주요 역사 유적지 및 명소 탐방", "landmark"),
      purpose("terrain", "지역별 자연 환경 및 지형 특성 관찰", "map"),
      purpose("family-bond", "가족 간의 유대감 형성 및 화목 도모", "users"),
      purpose("adapt", "새로운 환경에서의 적응력 및 사회성 향상", "sprout"),
    ],
  },
  {
    id: "kin",
    label: "친지·외가·친가 방문",
    icon: "house",
    fallbackPlace: "친척 댁",
    purposes: [
      purpose("filial", "웃어른 방문 및 효 실천", "hand"),
      purpose("relatives", "친척과의 만남을 통한 가족애 도모", "heart"),
      purpose("holiday-manner", "명절 및 전통 예절 체험", "scroll"),
      purpose("countryside", "시골 친지 방문을 통한 향토 문화 및 생활양식 이해", "house"),
      purpose("elders-story", "할머니·할아버지 옛날 이야기 청취를 통한 세대 간 공감", "message"),
      purpose("cooking", "친척과 함께하는 전통 음식 제철 요리 만들기", "pot"),
      purpose("housework", "친지 댁 집안일 돕기를 통한 타인 배려와 봉사 정신 체득", "hand"),
    ],
  },
  {
    id: "season",
    label: "시즌·계절별 활동",
    icon: "sun",
    fallbackPlace: "나들이 장소",
    purposes: [
      purpose("seasonal-nature", "계절 변화에 따른 자연 현상 및 동식물 관찰", "leaf"),
      purpose("year-end", "크리스마스/연말 분위기 탐방 및 사회적 문화 체험", "gift"),
      purpose("seasonal-sport", "계절 스포츠(수영/썰매/스키 등) 활동을 통한 신체 발달", "dumbbell"),
      purpose("solar-terms", "우리나라 24절기 및 절기 음식 체험", "calendar"),
      purpose("scenery", "봄꽃/단풍 등 계절별 대표 자연 풍경 관찰", "flower"),
      purpose("sunrise", "새해 해돋이/해넘이 관람을 통한 소원 적기 및 다짐", "sunrise"),
      purpose("water-safety", "여름철 물놀이 안전 수칙 실습 및 수영 기본기 익히기", "droplets"),
    ],
  },
  {
    id: "theme",
    label: "테마파크·공연·스포츠",
    icon: "ferris",
    fallbackPlace: "체험 장소",
    purposes: [
      purpose("safety-order", "안전 수칙 준수 및 공공장소 질서 의식 체득", "flag"),
      purpose("musical", "어린이 공연/뮤지컬 관람을 통한 문화적 소양 증진", "clapper"),
      purpose("sports-watch", "현장 스포츠 관람을 통한 규칙 준수 및 응원 문화 체험", "dumbbell"),
      purpose("ride-courage", "놀이기구 원리 탐구 및 공포 극복을 통한 자신감 향상", "ferris"),
      purpose("carnival", "페이스 페인팅 및 카니발 축제 참여를 통한 예술적 표현", "palette"),
      purpose("cinema", "영화관/소극장 이용을 통한 관람 에티켓 실습", "film"),
      purpose("parade", "마술/서커스/퍼레이드 관람을 통한 상상력 고취", "sparkles"),
    ],
  },
];

export function categoryById(id: string): Category {
  return categories.find((category) => category.id === id) ?? categories[0];
}
