"use client";

import * as React from "react";

import Link from "next/link";

import { ScrollArea, ScrollViewport } from "@/components/ui/scroll-area";

import { useAnchorObserver } from "@/hooks/use-anchor-observer";

import { cn } from "@/styles/utils";

import type { Route } from "next";

export type TOCItem = {
  title: string;
  url: string;
  depth: number;
};

const ActiveAnchorContext = React.createContext<string[]>([]);

const TOCContext = React.createContext<TOCItem[]>([]);

export function useActiveAnchor(): string | undefined {
  return React.useContext(ActiveAnchorContext).at(-1);
}

export function useTOC(): TOCItem[] {
  return React.useContext(TOCContext);
}

export function AnchorProvider({
  toc,
  children,
}: {
  toc: TOCItem[];
  children?: React.ReactNode;
}) {
  const headings = React.useMemo(
    () => toc.map((item) => item.url.slice(1)),
    [toc],
  );

  return (
    <TOCContext.Provider value={toc}>
      <ActiveAnchorContext.Provider value={useAnchorObserver(headings)}>
        {children}
      </ActiveAnchorContext.Provider>
    </TOCContext.Provider>
  );
}

function TOCItem({
  href,
  containerRef,
  ...props
}: Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const anchorRef = React.useRef<HTMLAnchorElement | null>(null);

  const isActive = React.useContext(ActiveAnchorContext).includes(
    href.slice(1),
  );

  React.useEffect(() => {
    const element = anchorRef.current;
    const container = containerRef.current;
    if (!isActive || !element || !container) return;

    container.scrollTo({
      top:
        element.offsetTop - (container.clientHeight - element.clientHeight) / 2,
      behavior: "smooth",
    });
  }, [isActive, containerRef]);

  return (
    <Link
      ref={anchorRef}
      data-active={isActive || undefined}
      href={href as Route}
      {...props}
    />
  );
}

export function TOCList({ className }: { className?: string }) {
  const toc = useTOC();
  const containerRef = React.useRef<HTMLDivElement>(null);

  return (
    <ScrollArea>
      <ScrollViewport ref={containerRef} className={className}>
        <nav className="flex flex-col gap-1 border-l">
          {toc.map((item) => (
            <TOCItem
              key={item.url}
              href={item.url}
              containerRef={containerRef}
              className={cn(
                "text-muted-foreground hover:text-foreground data-active:border-primary data-active:text-foreground -ml-px border-l border-transparent py-1.5 pl-4 text-sm transition-colors",
                item.depth !== 2 && "pl-8",
              )}
            >
              {item.title}
            </TOCItem>
          ))}
        </nav>
      </ScrollViewport>
    </ScrollArea>
  );
}
