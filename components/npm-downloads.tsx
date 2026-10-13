import Link from "next/link";

import { HugeiconsIcon } from "@hugeicons/react";
import { PackageIcon } from "@hugeicons/core-free-icons";

import { getDownloads } from "@/lib/npm";

const formatDownloads = (count: number) =>
  count >= 1000 ? `${(count / 1000).toFixed(1)}k` : count;

export async function NpmDownloads() {
  const downloads = await getDownloads();
  if (downloads === null) return null;

  return (
    <Link
      className="group outline-none"
      href="https://www.npmjs.com/package/nocommit"
    >
      <div className="text-muted-foreground/80 flex items-center gap-2 font-mono select-none group-hover:underline md:text-sm">
        <HugeiconsIcon
          className="size-4"
          icon={PackageIcon}
          strokeWidth={1.5}
        />
        {formatDownloads(downloads)}
      </div>
    </Link>
  );
}
