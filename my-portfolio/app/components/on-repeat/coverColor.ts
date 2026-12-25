"use client";

import { useEffect, useState } from "react";
import { FastAverageColor } from "fast-average-color";

export async function sampleDominantColor(url: string): Promise<string> {
  const result = await new FastAverageColor().getColorAsync(url, {
    algorithm: "dominant",
    crossOrigin: "anonymous",
  });
  return result.hex;
}

// Stale results from a previous url are ignored
export function useDominantColor(url: string | undefined): string | null {
  const [result, setResult] = useState<{ url: string; color: string } | null>(null);

  useEffect(() => {
    if (!url) return;
    let cancelled = false;
    sampleDominantColor(url)
      .then((color) => {
        if (!cancelled) setResult({ url, color });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [url]);

  return url && result?.url === url ? result.color : null;
}
