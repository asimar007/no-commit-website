"use client";

import * as React from "react";
import { Terminal, AnimatedSpan, TypingAnimation } from "@/components/ui/terminal";

export function HomeTerminal() {
  return (
    <div className="relative group mx-auto w-full max-w-2xl">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -inset-1.5 rounded-2xl bg-gradient-to-r from-primary/15 via-primary/5 to-primary/15 blur-xl opacity-60 group-hover:opacity-100 transition-opacity" />

      <Terminal
        title="terminal"
        className="relative bg-card/90 shadow-2xl border-border/80"
      >
        <TypingAnimation
          prefix={
            <span className="text-primary font-bold mr-2 select-none">$</span>
          }
          delay={200}
          duration={60}
        >
          nocommit
        </TypingAnimation>

        <AnimatedSpan delay={250} className="text-muted-foreground/80 flex items-center gap-2">
          <span className="text-blue-500">ℹ</span>
          <span>Analyzing staged changes (3 files)...</span>
        </AnimatedSpan>

        <AnimatedSpan delay={400} className="text-muted-foreground/80 flex items-center gap-2">
          <span className="text-amber-500">✨</span>
          <span>Gemini AI generated commit message:</span>
        </AnimatedSpan>

        <AnimatedSpan delay={200} className="my-1">
          <div className="rounded-md border border-primary/25 bg-primary/10 px-3 py-2 text-foreground font-medium flex items-center gap-2.5">
            <span className="text-primary font-bold">»</span>
            <span className="text-foreground">feat: add user authentication with JWT tokens</span>
          </div>
        </AnimatedSpan>

        <AnimatedSpan delay={300} className="text-muted-foreground/90 mt-1">
          <span>
            <span className="text-cyan-500 font-bold">?</span> What would you like to do?
          </span>
        </AnimatedSpan>

        <AnimatedSpan delay={250}>
          <div className="space-y-1 pl-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2 font-medium text-foreground">
              <span className="text-primary font-bold">❯</span>
              <span className="text-green-500 font-bold">✓</span>
              <span className="text-foreground">Commit</span>
            </div>
            <div className="text-muted-foreground/50 pl-5">✎ Edit</div>
            <div className="text-muted-foreground/50 pl-5">↻ Regenerate</div>
            <div className="text-muted-foreground/50 pl-5">✖ Cancel</div>
          </div>
        </AnimatedSpan>

        <AnimatedSpan delay={450} className="text-green-500 flex items-center gap-2 pt-2 font-medium">
          <span>✓</span>
          <span>[main 9d4f21a] feat: add user authentication with JWT tokens</span>
        </AnimatedSpan>

        <AnimatedSpan delay={150} className="text-muted-foreground/70 text-xs pl-5">
          <span>3 files changed, 142 insertions(+), 18 deletions(-)</span>
        </AnimatedSpan>
      </Terminal>
    </div>
  );
}
