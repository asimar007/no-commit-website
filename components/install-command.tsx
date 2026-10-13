import { CopyButton } from "@/components/copy-button";
import { FigmaWrapper } from "@/components/figma-wrapper";

export function InstallCommand() {
  return (
    <FigmaWrapper>
      <h1 className="text-muted-foreground/60 group relative inline-flex w-full items-center p-2 pr-8 font-mono text-sm tracking-tight">
        npm install -g&nbsp;
        <span className="text-secondary-foreground">nocommit</span>
        <CopyButton
          content="npm install -g nocommit"
          className="text-muted-foreground/50 absolute inset-0 cursor-pointer justify-end pr-2 opacity-0 transition-opacity group-hover:opacity-100 data-copied:opacity-100"
        />
      </h1>
    </FigmaWrapper>
  );
}
