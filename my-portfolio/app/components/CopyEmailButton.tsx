"use client";

import { useEffect, useRef, useState } from "react";
import { playCue } from "app/lib/sound";

const RESET_MS = 1500;
const layer =
  "col-start-1 row-start-1 transition-[opacity,filter] duration-150 ease-out motion-reduce:transition-none";

export function CopyEmailButton({
  email,
  label = "copy",
  className = "-mr-2 justify-items-end px-2 text-[15px]",
}: {
  email: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      window.location.href = `mailto:${email}`;
      return;
    }
    playCue("success");
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), RESET_MS);
  };

  return (
    <>
      <button
        type="button"
        data-own-sound
        onClick={copy}
        className={`press inline-grid min-h-11 min-w-10 items-center text-mute hover:text-ink no-js:hidden ${className}`}
      >
        <span
          aria-hidden={copied}
          className={`${layer} ${copied ? "opacity-0 blur-[2px]" : "opacity-100 blur-0"}`}
        >
          {label}
        </span>
        <span
          aria-hidden={!copied}
          className={`${layer} ${copied ? "opacity-100 blur-0" : "opacity-0 blur-[2px]"}`}
        >
          copied
        </span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "email copied" : ""}
      </span>
    </>
  );
}
