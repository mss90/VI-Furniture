import { useEffect, useMemo, useState } from "react";
import type { SiteData } from "../types";

export function useData() {
  const [raw, setRaw] = useState<SiteData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/content/data.json")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(setRaw)
      .catch((e) => setError(String(e)));
  }, []);

  const data = useMemo<SiteData | null>(() => {
    if (!raw) return null;
    // Only render curator-approved posts. If curator hasn't run yet, fall back to all.
    const allHaveFlag = raw.posts.every((p: any) => "showcase" in p);
    const curated = allHaveFlag ? raw.posts.filter((p: any) => p.showcase) : raw.posts;
    return {
      ...raw,
      posts: curated,
      stats: {
        ...raw.stats,
        total_posts: curated.length,
        total_images: curated.reduce((n, p) => n + (p.images?.length || 0), 0),
      },
    };
  }, [raw]);

  return { data, error };
}
