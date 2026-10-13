import { notFound } from "next/navigation";

import { MDXContent } from "@content-collections/mdx/react";

import { AnchorProvider } from "@/components/toc";
import { TOCMobile } from "@/components/toc-mobile";
import { TOCDesktop } from "@/components/toc-desktop";
import { ScrollToAnchor } from "@/components/scroll-to-anchor";

import { components } from "@/components/mdx-components";

import { allDocs } from "content-collections";

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

function getDoc(slug?: string[]) {
  const doc = allDocs.find(
    (doc) => JSON.stringify(doc.slugs) === JSON.stringify(slug),
  );
  if (!doc) notFound();
  return doc;
}

export async function generateStaticParams() {
  return allDocs.map((doc) => ({
    slug: doc.slugs,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;

  const doc = getDoc(slug);

  return {
    title: doc.title,
    description: doc.description,
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  const doc = getDoc(slug);

  return (
    <AnchorProvider toc={doc.toc}>
      <div className="flex w-full min-w-0 flex-col">
        <TOCMobile />
        <div className="flex w-full max-w-3xl min-w-0 grow flex-col px-6 py-10 lg:px-10">
          <header className="mb-8">
            <h1 className="text-foreground text-3xl font-semibold tracking-tight md:text-4xl">
              {doc.title}
            </h1>
            {doc.description && (
              <p className="text-muted-foreground mt-3 text-lg">
                {doc.description}
              </p>
            )}
          </header>
          <article className="prose">
            <MDXContent code={doc.mdx} components={components} />
          </article>
        </div>
      </div>
      <TOCDesktop />
      <ScrollToAnchor />
    </AnchorProvider>
  );
}
