import { categoryById, type DocKind, type GradeBand, type PurposeCopy } from "@/lib/catalog";
import { gwaWa } from "@/lib/korean";
import { closers, writing } from "@/lib/writing";

export interface SentenceInput {
  doc: DocKind;
  grade: GradeBand;
  categoryId: string;
  purposeIds: string[];
  place: string;
  companion: string;
}

export interface SentenceOutput {
  application: string;
  report: string;
}

const EMPTY_PLACE = "해당 체험 장소";
const EMPTY_COMPANION = "가족과 함께";
/** With more purposes than this, each one gives a single line instead of two. */
const FULL_DETAIL_LIMIT = 3;

export function buildSentences(input: SentenceInput): SentenceOutput {
  const category = categoryById(input.categoryId);
  const selected = category.purposes.filter((purpose) => input.purposeIds.includes(purpose.id));
  if (selected.length === 0) return { application: "", report: "" };

  const place = input.place.trim() || EMPTY_PLACE;
  const companion = companionPhrase(input.companion);
  const perPurpose = selected.length > FULL_DETAIL_LIMIT ? 1 : 2;

  return {
    application: buildApplication(place, companion, selected, input.grade, perPurpose),
    report: buildReport(place, companion, selected, input.grade, perPurpose, category.id),
  };
}

function companionPhrase(raw: string): string {
  const text = raw.trim();
  if (!text) return EMPTY_COMPANION;
  if (text.endsWith("함께")) return text;
  return `${text}${gwaWa(text)} 함께`;
}

function buildApplication(
  place: string,
  companion: string,
  purposes: PurposeCopy[],
  grade: GradeBand,
  perPurpose: number,
): string {
  const items = purposes.flatMap((purpose) => planItems(purpose, grade).slice(0, perPurpose));

  let intro: string;
  if (grade === "lower") {
    intro = `${companion} ${place}에 방문하여 아래 활동을 직접 해 보며 보고, 듣고, 느끼는 경험을 쌓고자 교외체험학습을 신청합니다.`;
  } else {
    const subjects = subjectsOf(items);
    const linked = subjects.length > 0 ? `${subjects.join("·")} 교과와 연계한 ` : "";
    intro = `${companion} ${place}에 방문하여 ${linked}아래 활동을 통해 교과에서 배운 내용을 현장에서 확인하고 탐구하고자 교외체험학습을 신청합니다.`;
  }

  return [intro, ...items.map((item) => `· ${item}`)].join("\n");
}

function buildReport(
  place: string,
  companion: string,
  purposes: PurposeCopy[],
  grade: GradeBand,
  perPurpose: number,
  categoryId: string,
): string {
  const body = varyOpeners(purposes.flatMap((purpose) => reportSentences(purpose, grade).slice(0, perPurpose)));
  const closer = closers[categoryId]?.[grade];
  return [`${companion} ${place}에 다녀왔다.`, ...body, ...(closer ? [closer] : [])].join(" ");
}

function planItems(purpose: PurposeCopy, grade: GradeBand): string[] {
  const entry = writing[purpose.id];
  if (entry) return entry.plan[grade];
  return [grade === "upper" ? purpose.label : `${purpose.label} 체험하기`];
}

function reportSentences(purpose: PurposeCopy, grade: GradeBand): string[] {
  const entry = writing[purpose.id];
  if (entry) return entry.report[grade];
  return [`${purpose.label} 활동을 해 보았다.`];
}

/** The school subjects named by "[과학] …" tags, in first-seen order. */
function subjectsOf(items: string[]): string[] {
  const seen: string[] = [];
  for (const item of items) {
    const match = /^\[([^\]]+)\]/.exec(item);
    if (match && !seen.includes(match[1])) seen.push(match[1]);
  }
  return seen;
}

/** "과학 시간에 배운 …" twice in a row reads stiffly, so later ones start with "또한". */
function varyOpeners(sentences: string[]): string[] {
  const used = new Set<string>();
  return sentences.map((sentence) => {
    const opener = /^(\S+ 시간에 배운)/.exec(sentence)?.[1];
    if (!opener) return sentence;
    if (used.has(opener)) return `또한 ${sentence}`;
    used.add(opener);
    return sentence;
  });
}
