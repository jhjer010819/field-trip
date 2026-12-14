import { purposeIndex, type DocKind, type GradeBand, type PurposeCopy } from "@/lib/catalog";
import { diary, type DiaryLine } from "@/lib/diary";
import { eulReul, gwaWa, hasBatchim } from "@/lib/korean";
import { closers, writing } from "@/lib/writing";

export interface SentenceInput {
  doc: DocKind;
  grade: GradeBand;
  /** In the order they were picked; they may come from different categories. */
  purposeIds: string[];
  place: string;
  companion: string;
  /** One activity of the day the lists don't cover, e.g. "판다 루이바오 보기". */
  custom?: string;
  /** Picks which version of each diary line to use; Math.random by default. */
  random?: () => number;
}

export interface SentenceOutput {
  application: string;
  report: string;
}

const EMPTY_PLACE = "해당 체험 장소";
const EMPTY_COMPANION = "가족과 함께";
/** With more purposes than this, upper grades get one line per purpose instead of two. */
const FULL_DETAIL_LIMIT = 3;
/** The place name goes into these "{at}" spots of a lower-grade report (0-based). */
const PLACE_SPOTS = new Set([0, 2]);
/** Leads into each activity after the first, so the diary reads as one day. */
const LINKS = ["", "그다음에는 ", "또 ", "마지막으로 "];

export function buildSentences(input: SentenceInput): SentenceOutput {
  const selected = input.purposeIds.map((id) => purposeIndex[id]).filter((entry) => entry !== undefined);
  const custom = cleanCustom(input.custom ?? "");
  if (selected.length === 0 && !custom) return { application: "", report: "" };

  const typed = input.place.trim();
  const place = typed || EMPTY_PLACE;
  const companion = companionPhrase(input.companion);
  const purposes = selected.map((entry) => entry.purpose);
  const closerCategory = selected[0]?.categoryId;
  const random = input.random ?? Math.random;

  return {
    application: buildApplication(place, companion, purposes, input.grade, custom),
    report:
      input.grade === "lower"
        ? buildLowerReport(place, typed, companion, purposes, custom, random)
        : buildUpperReport(place, typed, companion, purposes, custom, closerCategory),
  };
}

function cleanCustom(raw: string): string {
  return raw.trim().replace(/[.。!?]+$/, "").trim();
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
  custom: string,
): string {
  const perPurpose = purposes.length > FULL_DETAIL_LIMIT ? 1 : 2;
  const items = purposes.flatMap((purpose) => planItems(purpose, grade).slice(0, perPurpose));
  if (custom) items.push(custom);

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

/**
 * A diary: for each activity a feeling and something the child did, then the
 * day's favourite moment if one was typed, then one resolve to finish.
 */
function buildLowerReport(
  place: string,
  typed: string,
  companion: string,
  purposes: PurposeCopy[],
  custom: string,
  random: () => number,
): string {
  const lines = purposes.map((purpose) => pickDiary(purpose, random));
  const many = purposes.length >= 3;
  const body: string[] = [];
  lines.forEach(([feel, did], index) => {
    // With three or four activities, only the first keeps its feeling line.
    const first = !many || index === 0 ? [feel, did] : [did];
    // A feeling line can start with "처음에는", which "그다음에는" would clash with.
    const link =
      first.length === 2 && index > 0
        ? "그리고 "
        : index === lines.length - 1 && index >= 2
          ? LINKS[3]
          : (LINKS[index] ?? LINKS[2]);
    first[0] = `${link}${first[0]}`;
    body.push(...first);
  });
  if (custom) {
    body.push(
      lines.length > 0
        ? `특히 ${custom}${hasBatchim(custom) ? "이" : "가"} 가장 기억에 남는다.`
        : `${custom}${eulReul(custom)} 했는데 정말 즐거웠다.`,
    );
  }
  const last = lines[lines.length - 1];
  body.push(last ? last[2] : "다음에도 이런 체험을 또 해 보고 싶다.");

  return fillPlace([`${companion} ${place}에 다녀왔다.`, ...body], typed).join(" ");
}

function buildUpperReport(
  place: string,
  typed: string,
  companion: string,
  purposes: PurposeCopy[],
  custom: string,
  closerCategory: string | undefined,
): string {
  const perPurpose = purposes.length > FULL_DETAIL_LIMIT ? 1 : 2;
  const body = varyOpeners(purposes.flatMap((purpose) => reportSentences(purpose).slice(0, perPurpose)));
  // Name the place again where a later activity starts from what was learned in class.
  const spot = body.findIndex((sentence, index) => index > 0 && /^(또한 )?\S+ 시간에 배운/.test(sentence));
  if (typed && spot > 0) body[spot] = withPlace(body[spot], typed);
  if (custom) {
    body.push(
      body.length > 0
        ? `이 밖에도 ${custom} 활동을 직접 해 보며 체험의 폭을 넓힐 수 있었다.`
        : `${custom} 활동을 직접 해 보며 교과서 밖에서 새로운 것을 배울 수 있었다.`,
    );
  }
  const closer = closerCategory ? closers[closerCategory]?.upper : undefined;
  return [`${companion} ${place}에 다녀왔다.`, ...body, ...(closer ? [closer] : [])].join(" ");
}

/** "또한 과학 시간에…" → "또한 에버랜드에서 과학 시간에…" */
function withPlace(sentence: string, place: string): string {
  const at = `${place}에서 `;
  return sentence.startsWith("또한 ") ? `또한 ${at}${sentence.slice(3)}` : `${at}${sentence}`;
}

function pickDiary(purpose: PurposeCopy, random: () => number): DiaryLine {
  const versions = diary[purpose.id];
  if (versions && versions.length > 0) {
    const index = Math.min(versions.length - 1, Math.floor(random() * versions.length));
    return versions[index];
  }
  const [first, second] = writing[purpose.id]?.report.lower ?? [`${purpose.label} 활동을 해 보았다.`, ""];
  return [first, second, "다음에도 또 해 보고 싶다."];
}

/** Puts the place name into some "{at}" spots and drops the rest. */
function fillPlace(sentences: string[], typed: string): string[] {
  let spot = 0;
  return sentences.map((sentence) =>
    sentence.replace(/\{at\}/g, () => {
      const use = typed !== "" && PLACE_SPOTS.has(spot);
      spot += 1;
      return use ? `${typed}에서 ` : "";
    }),
  );
}

function planItems(purpose: PurposeCopy, grade: GradeBand): string[] {
  const entry = writing[purpose.id];
  if (entry) return entry.plan[grade];
  return [grade === "upper" ? purpose.label : `${purpose.label} 체험하기`];
}

function reportSentences(purpose: PurposeCopy): string[] {
  const entry = writing[purpose.id];
  if (entry) return [...entry.report.upper];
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
