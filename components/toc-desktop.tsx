"use client";

import { TOCList, useTOC } from "@/components/toc";

export function TOCDesktop() {
  const toc = useTOC();

  if (toc.length === 0) return null;

  return (
    <div className="sticky top-20 hidden w-56 shrink-0 self-start py-8 pe-4 xl:block">
      <div className="mb-4">
        <span className="text-foreground text-xs font-medium uppercase tracking-wider">
          On this page
        </span>
      </div>
      <TOCList className="relative max-h-[calc(100vh-12rem)] min-h-0" />
    </div>
  );
}
