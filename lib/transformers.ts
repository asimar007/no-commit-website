import type { ShikiTransformer } from "shiki";

export const transformers = [
  {
    code(node) {
      if (node.tagName !== "code") return;

      const raw = this.source;
      if (!/^npm install\s/.test(raw)) return;

      node.properties["__npm__"] = raw;
      node.properties["__pnpm__"] = raw.replace("npm install", "pnpm add");
      node.properties["__bun__"] = raw.replace("npm install", "bun add");
    },
  },
] as ShikiTransformer[];
