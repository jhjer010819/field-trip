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
    label: "박물관·과학관",
    icon: "landmark",
    fallbackPlace: "전시관",
    purposes: [
      purpose("science-exhibit", "과학 체험 전시", "flask"),
      purpose("art-view", "미술 작품 감상", "palette"),
      purpose("dino-bio", "공룡·생물 관찰", "bone"),
      purpose("space", "우주·천문", "rocket"),
      purpose("career", "직업 체험", "briefcase"),
      purpose("artifacts", "역사 유물 관람", "scroll"),
      purpose("craft", "전통 공예 체험", "flower"),
      purpose("robot-ai", "로봇·AI 체험", "bot"),
    ],
  },
  {
    id: "nature",
    label: "자연·생태",
    icon: "trees",
    fallbackPlace: "체험 장소",
    purposes: [
      purpose("forest", "숲 생태 관찰", "trees"),
      purpose("camping", "캠핑", "tent"),
      purpose("farm-village", "농촌·어촌 체험", "apple"),
      purpose("ocean", "바다 생물·환경", "droplets"),
      purpose("arboretum", "수목원·식물원", "leaf"),
      purpose("harvest", "농작물 수확", "wheat"),
      purpose("animal-care", "먹이주기·승마", "paw"),
      purpose("zoo", "동물원·아쿠아리움", "paw"),
      purpose("stars", "별자리 관측", "moon"),
    ],
  },
  {
    id: "travel",
    label: "여행",
    icon: "plane",
    fallbackPlace: "여행지",
    purposes: [
      purpose("local-food", "현지 음식 맛보기", "utensils"),
      purpose("transit", "대중교통 이용", "bus"),
      purpose("language", "외국어 써 보기", "languages"),
      purpose("culture-diff", "다른 문화 이해", "globe"),
      purpose("heritage", "유적지·명소 탐방", "landmark"),
      purpose("terrain", "자연·지형 관찰", "map"),
      purpose("family-bond", "가족과 추억 쌓기", "users"),
      purpose("adapt", "낯선 곳 적응", "sprout"),
    ],
  },
  {
    id: "kin",
    label: "친척 방문",
    icon: "house",
    fallbackPlace: "친척 댁",
    purposes: [
      purpose("filial", "웃어른 찾아뵙기", "hand"),
      purpose("relatives", "친척과 만남", "heart"),
      purpose("holiday-manner", "명절 예절", "scroll"),
      purpose("countryside", "시골 생활 체험", "house"),
      purpose("elders-story", "옛날이야기 듣기", "message"),
      purpose("cooking", "전통 음식 만들기", "pot"),
      purpose("housework", "집안일 돕기", "hand"),
    ],
  },
  {
    id: "season",
    label: "계절·시즌",
    icon: "sun",
    fallbackPlace: "나들이 장소",
    purposes: [
      purpose("seasonal-nature", "계절 자연 관찰", "leaf"),
      purpose("year-end", "크리스마스·연말 축제", "gift"),
      purpose("seasonal-sport", "스키·눈썰매", "dumbbell"),
      purpose("solar-terms", "절기 음식", "calendar"),
      purpose("scenery", "꽃구경·단풍놀이", "flower"),
      purpose("sunrise", "해돋이·해넘이", "sunrise"),
      purpose("water-safety", "물놀이·수영", "droplets"),
    ],
  },
  {
    id: "theme",
    label: "테마파크·공연",
    icon: "ferris",
    fallbackPlace: "체험 장소",
    purposes: [
      purpose("safety-order", "질서·안전 지키기", "flag"),
      purpose("musical", "공연·뮤지컬", "clapper"),
      purpose("sports-watch", "스포츠 경기 관람", "dumbbell"),
      purpose("ride-courage", "놀이기구 타기", "ferris"),
      purpose("carnival", "축제 참여", "palette"),
      purpose("cinema", "영화 관람", "film"),
      purpose("parade", "퍼레이드·마술·서커스", "sparkles"),
    ],
  },
];

export function categoryById(id: string): Category {
  return categories.find((category) => category.id === id) ?? categories[0];
}

/** Activities can be mixed across categories, so each one knows its own. */
export const purposeIndex: Record<string, { purpose: PurposeCopy; categoryId: string }> = Object.fromEntries(
  categories.flatMap((category) =>
    category.purposes.map((purpose) => [purpose.id, { purpose, categoryId: category.id }] as const),
  ),
);

export const MAX_PURPOSES = 4;

/** One tap fills the usual activities for a common kind of trip. */
export interface Preset {
  id: string;
  emoji: string;
  label: string;
  purposeIds: string[];
}

export const presets: Preset[] = [
  { id: "themepark", emoji: "🎢", label: "테마파크", purposeIds: ["ride-courage", "parade", "safety-order"] },
  { id: "zoo", emoji: "🐼", label: "동물원·아쿠아리움", purposeIds: ["zoo", "ocean"] },
  { id: "snow", emoji: "⛷️", label: "스키·눈썰매", purposeIds: ["seasonal-sport", "seasonal-nature"] },
  { id: "christmas", emoji: "🎄", label: "크리스마스·연말", purposeIds: ["year-end", "parade"] },
  { id: "camping", emoji: "🏕️", label: "캠핑", purposeIds: ["camping", "stars", "forest"] },
  { id: "museum", emoji: "🏛️", label: "박물관·유적지", purposeIds: ["artifacts", "heritage"] },
  { id: "abroad", emoji: "✈️", label: "해외여행", purposeIds: ["culture-diff", "language", "local-food"] },
  { id: "holiday", emoji: "🧧", label: "명절 친척 방문", purposeIds: ["holiday-manner", "filial", "relatives"] },
];
