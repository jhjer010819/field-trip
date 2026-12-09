import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE = "https://fieldtrip.mymallow.cloud";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, lastModified: "2026-12-09" },
    { url: `${SITE}/about/`, lastModified: "2026-12-09" },
    { url: `${SITE}/privacy/`, lastModified: "2026-12-09" },
    { url: `${SITE}/terms/`, lastModified: "2026-12-09" },
  ];
}
