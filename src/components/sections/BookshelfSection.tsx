"use client";

import Link from "next/link";
import { Bookshelf } from "@/components/ui/Bookshelf";
import { BOOKS } from "@/data/portfolio";

export function BookshelfSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      id="bookshelf"
      aria-labelledby="bookshelf-heading"
      className={standalone ? "" : "mb-12"}
    >
      {!standalone && (
        <div className="mb-3.5 flex items-baseline justify-between gap-3">
          <h2
            id="bookshelf-heading"
            className="font-mono text-[13px] font-medium lowercase tracking-wide text-[#737373]"
          >
            bookshelf
          </h2>
          <Link
            href="/bookshelf"
            className="font-mono text-[11.5px] text-[#737373] transition-colors hover:text-[#ededed]"
          >
            open page -&gt;
          </Link>
        </div>
      )}

      <div className="surface-card overflow-hidden rounded-[14px] border border-[#262626] px-4 py-6">
        <Bookshelf books={BOOKS} sound height={standalone ? 310 : 250} />
      </div>
    </section>
  );
}
