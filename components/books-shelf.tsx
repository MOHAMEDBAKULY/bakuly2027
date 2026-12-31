"use client";

import { usePortfolio } from "./break-ui-provider";
import { PagerDots, PagerStatus, usePager } from "./pager";
import { ShimmerImage } from "./shimmer-image";
import { cardBase } from "./ui";

const PER_PAGE = 3;

const statusColor: Record<"Reading" | "Next" | "Finished", string> = {
  Reading: "text-[#4ade80]",
  Next: "text-[#facc15]",
  Finished: "text-[#9ca3af]",
};

export function BooksShelf() {
  const { books } = usePortfolio();
  const PAGES = Math.ceil(books.length / PER_PAGE);
  const pages = Array.from({ length: PAGES }, (_, i) => books.slice(i * PER_PAGE, (i + 1) * PER_PAGE));
  const pager = usePager(Math.max(PAGES, 1));
  const first = books.length === 0 ? 0 : pager.page * PER_PAGE + 1;
  const last = books.length === 0 ? 0 : first + (pages[pager.page]?.length ?? 0) - 1;

  return (
    <article
      aria-roledescription="carousel"
      aria-labelledby="books-title"
      className={`${cardBase} flex flex-col gap-3 p-4`}
      onKeyDown={pager.onKeyDown}
    >
      <div className="flex min-w-0 items-center justify-between gap-2">
        <h2 id="books-title" className="min-w-0 text-base font-medium text-fg">
          Reading shelf
        </h2>
        <PagerDots pager={pager} />
      </div>
      <PagerStatus>
        {books.length === 0 ? "No books yet" : `Page ${pager.page + 1} of ${PAGES}: books ${first} to ${last} of ${books.length}`}
      </PagerStatus>

      <div className="pan-y overflow-hidden">
        {books.length === 0 ? (
          <p className="text-sm text-label">No books yet</p>
        ) : (
        <div className={`flex ${pager.trackClass}`} style={{ transform: `translateX(-${pager.page * 100}%)` }}>
          {pages.map((page, i) => (
            <ul
              key={page[0]?.title ?? i}
              role="group"
              aria-roledescription="slide"
              aria-label={`Books ${i * PER_PAGE + 1}–${i * PER_PAGE + page.length}`}
              inert={i !== pager.page}
              className="flex w-full shrink-0 flex-col gap-2 lg:gap-1.5"
            >
              {page.map((b) => (
                <li key={b.title} className="flex min-h-9 min-w-0 items-center gap-2.5 lg:min-h-8">
                  <span className="relative h-9 w-6 shrink-0 overflow-hidden rounded-[4px] border border-line bg-inner lg:h-8 lg:w-[22px]">
                    <ShimmerImage
                      src={b.cover}
                      alt=""
                      width={b.width}
                      height={b.height}
                      loading="lazy"
                      fallback="silent"
                      className="h-full w-full object-cover"
                    />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span title={b.title} className="truncate text-xs font-medium text-fg">
                      {b.title}
                    </span>
                    <span title={b.author} className="truncate text-2xs text-micro">
                      {b.author}
                    </span>
                  </span>
                  <span className={`shrink-0 font-mono text-2xs leading-none ${statusColor[b.status]}`}>{b.status}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
        )}
      </div>
    </article>
  );
}
