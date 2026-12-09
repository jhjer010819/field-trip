"use client";

import { useEffect, useState } from "react";

import { RELATED_FALLBACK } from "@/lib/related-fallback";

export type RelatedItem = { title: string; url: string; thumb: string | null; desc: string; meta?: string };
export type RelatedEntry = { relatedTools: RelatedItem[]; relatedPosts: RelatedItem[] };

const TOOL_ID = "fieldtrip";
const RELATED_URL = "https://mymallow.cloud/tools/related.json";
const QUIZ_SECTION: RelatedItem = {
  title: "퀴즈",
  url: "https://mymallow.cloud/quiz/",
  thumb: "https://mymallow.cloud/logo.png",
  desc: "초성, 속담, 맞춤법, 영단어 퀴즈를 모아 둔 페이지입니다.",
};

function isQuizSection(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.hostname === "mymallow.cloud" && parsed.pathname.replace(/\/+$/, "") === "/quiz";
  } catch {
    return false;
  }
}

/** 추천 목록을 받아 온 뒤에도, 받아 오지 못했을 때도 퀴즈 링크는 남긴다. */
function withQuizSection(entry: RelatedEntry): RelatedEntry {
  if (entry.relatedTools.some((item) => isQuizSection(item.url))) return entry;
  return { ...entry, relatedTools: [...entry.relatedTools, QUIZ_SECTION] };
}

function safeHttps(value: unknown): value is string {
  return typeof value === "string" && value.startsWith("https://");
}

function cleanItems(value: unknown, max: number): RelatedItem[] {
  if (!Array.isArray(value)) return [];
  const items: RelatedItem[] = [];
  for (const raw of value) {
    if (!raw || typeof raw !== "object") continue;
    const item = raw as Record<string, unknown>;
    if (typeof item.title !== "string" || !safeHttps(item.url)) continue;
    items.push({
      title: item.title,
      url: item.url,
      thumb: safeHttps(item.thumb) ? item.thumb : null,
      desc: typeof item.desc === "string" ? item.desc : "",
      meta: typeof item.meta === "string" ? item.meta : undefined,
    });
    if (items.length >= max) break;
  }
  return items;
}

function Row({ item, kind }: { item: RelatedItem; kind: "tool" | "post" }) {
  const thumbClass =
    kind === "tool"
      ? "h-11 w-11 shrink-0 rounded-md bg-[#f1f4f8] object-cover sm:h-12 sm:w-12"
      : "h-11 w-[62px] shrink-0 rounded-md bg-[#f1f4f8] object-cover sm:h-12 sm:w-[72px]";
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 border-b border-[#e8edf3] py-3"
    >
      {item.thumb ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={item.thumb} alt="" loading="lazy" className={thumbClass} />
      ) : (
        <span aria-hidden="true" className={thumbClass} />
      )}
      <span className="min-w-0 flex-1">
        {kind === "tool" ? (
          <>
            <span className="block truncate text-[14px] font-bold leading-5 tracking-[-0.03em] text-[#121417]">
              {item.title}
            </span>
            {item.desc ? (
              <span className="mt-0.5 block truncate text-[12px] leading-4 text-[#8b93a1] sm:text-[13px] sm:leading-5">
                {item.desc}
              </span>
            ) : null}
          </>
        ) : (
          <>
            <span className="line-clamp-2 block text-[14px] font-bold leading-5 tracking-[-0.03em] text-[#121417]">
              {item.title}
            </span>
            {item.meta ? <span className="mt-0.5 block text-[11px] text-[#8b93a1]">{item.meta}</span> : null}
          </>
        )}
      </span>
      {kind === "tool" ? (
        <span aria-hidden="true" className="shrink-0 text-[16px] font-semibold text-[#c5cdd6]">
          ›
        </span>
      ) : null}
    </a>
  );
}

/** 메인 사이트가 만든 추천 목록(툴 1~2개, 관련 글 3~4편)을 하단에 보여 준다. */
export function RelatedFooter() {
  const [entry, setEntry] = useState<RelatedEntry>(RELATED_FALLBACK);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);
    fetch(RELATED_URL, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
      .then((data: { tools?: Record<string, Partial<RelatedEntry>> }) => {
        const found = data.tools?.[TOOL_ID];
        if (!found) return;
        const relatedTools = cleanItems(found.relatedTools, 2).filter(
          (item) => !item.url.includes(window.location.hostname),
        );
        const relatedPosts = cleanItems(found.relatedPosts, 4);
        if (relatedTools.length === 0 && relatedPosts.length === 0) return;
        setEntry({ relatedTools, relatedPosts });
      })
      .catch(() => {})
      .finally(() => window.clearTimeout(timer));
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, []);

  const visible = withQuizSection(entry);
  if (visible.relatedTools.length === 0 && visible.relatedPosts.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" data-related-footer className="mt-10">
      <h2 id="related-heading" className="text-[17px] font-extrabold tracking-[-0.04em] text-[#121417]">
        같이 보면 좋은
      </h2>
      <div className="mt-1 border-t border-[#e8edf3]">
        {visible.relatedTools.map((item) => (
          <Row key={item.url} item={item} kind="tool" />
        ))}
        {visible.relatedPosts.map((item) => (
          <Row key={item.url} item={item} kind="post" />
        ))}
      </div>
    </section>
  );
}
