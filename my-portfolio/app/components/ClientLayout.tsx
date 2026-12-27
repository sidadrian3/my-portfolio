"use client";

import { Navbar } from "../components/nav";
import { HoverSounds } from "./HoverSounds";
import { PressSounds } from "./PressSounds";
import { usePathname } from "next/navigation";

// A native hash entry has no router state, so Back would later keep the wrong page on screen.
function skipToContent(event: React.MouseEvent) {
  const content = document.getElementById("content");
  if (!content) return;
  event.preventDefault();
  content.scrollIntoView();
  content.focus({ preventScroll: true });
}

export default function ClientLayout({
  children,
  footer,
}: {
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="relative isolate flex min-h-screen w-full min-w-0 flex-col">
      <a
        href="#content"
        onClick={skipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-full focus:bg-ink focus:px-[18px] focus:text-sm focus:font-semibold focus:text-bg"
      >
        skip to content
      </a>
      <div data-lamp aria-hidden className="lamp" />
      <Navbar />
      <PressSounds />
      <HoverSounds />
      <div className="mx-auto flex w-full max-w-[720px] flex-grow flex-col px-4 sm:px-7">
        <main
          key={pathname}
          id="content"
          tabIndex={-1}
          className="page-in mt-6 mb-6 flex flex-grow flex-col gap-16 focus-visible:outline-none"
        >
          {children}
        </main>
        {footer}
      </div>
    </div>
  );
}
