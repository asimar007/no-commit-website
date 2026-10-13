import Link from "next/link";

import {
  CodeBlockCommand,
  CodeBlockCommandProps,
} from "@/components/code-block-command";

import type { Route } from "next";

export const components = {
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    if (!props.href) return <a {...props} />;

    const isExternal = props.href.startsWith("http");

    return isExternal ? (
      <a target="_blank" rel="noopener noreferrer" {...props} />
    ) : (
      <Link href={props.href as Route} {...props} />
    );
  },
  code: (props: CodeBlockCommandProps) =>
    props.__npm__ ? <CodeBlockCommand {...props} /> : <code {...props} />,
};
