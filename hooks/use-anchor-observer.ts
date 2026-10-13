"use client";

import * as React from "react";

export function useAnchorObserver(watch: string[]): string[] {
  const [activeAnchor, setActiveAnchor] = React.useState<string[]>([]);

  React.useEffect(() => {
    let visible: string[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !visible.includes(entry.target.id)) {
            visible = [...visible, entry.target.id];
          } else if (
            !entry.isIntersecting &&
            visible.includes(entry.target.id)
          ) {
            visible = visible.filter((v) => v !== entry.target.id);
          }
        }

        if (visible.length > 0) setActiveAnchor(visible);
      },
      {
        rootMargin: "-80px 0% -70% 0%",
        threshold: 1,
      },
    );

    function onScroll(): void {
      const element = document.scrollingElement;
      if (!element) return;
      const top = element.scrollTop;

      if (top <= 0) setActiveAnchor(watch.slice(0, 1));
      else if (top + element.clientHeight >= element.scrollHeight - 6) {
        setActiveAnchor(watch.slice(-1));
      }
    }

    for (const heading of watch) {
      const element = document.getElementById(heading);
      if (element) observer.observe(element);
    }

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [watch]);

  return activeAnchor.slice(0, 1);
}
