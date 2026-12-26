"use client";

import { useEffect, useState } from "react";
import { hslToRgb, parseHex, rgbToHsl } from "app/lib/color";

export const NO_COLOR = "#8c8f94";
const PALE_NO_COLOR = "#dcd8d2";

const SAMPLE_SIZE = 50;
const HUE_BUCKETS_PER_SECTOR = 4;
const MIN_CHROMA = 0.12;
const MIN_COLOUR_SHARE = 0.002;

type Bucket = { weight: number; r: number; g: number; b: number };

function toHex(channels: number[]): string {
  return `#${channels.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
}

// Picks the most colourful hue rather than the most common colour, which is black on most dark covers
export function blockColor(pixels: Uint8ClampedArray): string {
  const buckets: Bucket[] = [];
  let lightness = 0;
  const count = pixels.length / 4;

  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];
    const [hue, , light] = rgbToHsl(r / 255, g / 255, b / 255);
    lightness += light;

    const chroma = (Math.max(r, g, b) - Math.min(r, g, b)) / 255;
    if (chroma < MIN_CHROMA) continue;

    const key = Math.floor(hue * 6 * HUE_BUCKETS_PER_SECTOR);
    const bucket = (buckets[key] ??= { weight: 0, r: 0, g: 0, b: 0 });
    const weight = chroma * chroma;
    bucket.weight += weight;
    bucket.r += r * weight;
    bucket.g += g * weight;
    bucket.b += b * weight;
  }

  const [top] = Object.values(buckets).sort((a, b) => b.weight - a.weight);
  if (!top || top.weight / count < MIN_COLOUR_SHARE) {
    return lightness / count > 0.5 ? PALE_NO_COLOR : NO_COLOR;
  }

  const [hue, saturation, light] = rgbToHsl(
    top.r / top.weight / 255,
    top.g / top.weight / 255,
    top.b / top.weight / 255
  );
  const vivid = hslToRgb(
    hue,
    Math.min(0.92, saturation * 1.45 + 0.08),
    Math.min(0.66, Math.max(0.5, light + 0.06))
  );
  return toHex(vivid.map((v) => v * 255));
}

export function blockInk(hex: string): "#000000" | "#ffffff" {
  const [r, g, b] = (parseHex(hex) ?? [0, 0, 0]).map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return (luminance + 0.05) / 0.05 >= 1.05 / (luminance + 0.05) ? "#000000" : "#ffffff";
}

const cache = new Map<string, string>();

function sampleCover(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const image = new window.Image();
    image.crossOrigin = "anonymous";
    image.onerror = reject;
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = SAMPLE_SIZE;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) return reject(new Error("no canvas"));
      context.drawImage(image, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
      resolve(blockColor(context.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE).data));
    };
    image.src = url;
  });
}

// Keeps the last colour until the next cover has been read, so a switch fades from colour to colour
export function useBlockColor(url: string): string {
  const [color, setColor] = useState(() => cache.get(url) ?? NO_COLOR);

  useEffect(() => {
    const known = url ? cache.get(url) : NO_COLOR;
    if (known) return setColor(known);

    let cancelled = false;
    sampleCover(url)
      .then((sampled) => {
        cache.set(url, sampled);
        if (!cancelled) setColor(sampled);
      })
      .catch(() => {
        if (!cancelled) setColor(NO_COLOR);
      });
    return () => {
      cancelled = true;
    };
  }, [url]);

  return color;
}
