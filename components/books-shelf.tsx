"use client";

import { books } from "@/lib/content";
import { PagerDots, PagerStatus, usePager } from "./pager";
import { cardBase } from "./ui";

const PER_PAGE = 3;
const PAGES = Math.ceil(books.length / PER_PAGE);
const pages = Array.from({ length: PAGES }, (_, i) => books.slice(i * PER_PAGE, (i + 1) * PER_PAGE));

const badge: Record<(typeof books)[number]["status"], string> = {
  Reading: "bg-[#dcfce7] text-[#14532d]",
  Next: "bg-[#fef3c7] text-[#854d0e]",
  Finished: "bg-[#3f3f46] text-[#e4e4e7]",
};

/** Reading shelf: 3 books per page; off-page books are inert. */
export function BooksShelf() {
  const pager = usePager(PAGES);
  const first = pager.page * PER_PAGE + 1;
  const last = first + pages[pager.page].length - 1;

  return (
    <article
      aria-roledescription="carousel"
      aria-labelledby="books-title"
      className={`${cardBase} flex flex-col gap-3 p-4`}
      onKeyDown={pager.onKeyDown}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 id="books-title" className="text-base font-semibold text-fg">
          Reading shelf
        </h2>
        <PagerDots pager={pager} />
      </div>
      <PagerStatus>
        Page {pager.page + 1} of {PAGES}: books {first} to {last} of {books.length}
      </PagerStatus>

      <div className="overflow-hidden">
        <div className={`flex ${pager.trackClass}`} style={{ transform: `translateX(-${pager.page * 100}%)` }}>
          {pages.map((page, i) => (
            <ul
              key={page[0].title}
              role="group"
              aria-roledescription="slide"
              aria-label={`Books ${i * PER_PAGE + 1}–${i * PER_PAGE + page.length}`}
              inert={i !== pager.page}
              className="flex w-full shrink-0 flex-col gap-2 lg:gap-1.5"
            >
              {page.map((b) => (
                <li key={b.title} className="flex h-9 min-w-0 items-center gap-2.5 lg:h-8">
                  <span className="relative h-9 w-6 shrink-0 overflow-hidden rounded-[4px] border border-line bg-inner lg:h-8 lg:w-[22px]">
                    <img
                      src={b.cover}
                      alt=""
                      width={b.width}
                      height={b.height}
                      loading={i === 0 ? "eager" : "lazy"}
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="truncate text-xs font-medium text-fg">{b.title}</span>
                    <span className="truncate text-2xs text-micro">{b.author}</span>
                  </span>
                  <span
                    className={`inline-flex h-4 min-w-[4.25rem] shrink-0 items-center justify-center rounded-full px-1.5 font-mono text-2xs leading-none ${badge[b.status]}`}
                  >
                    {b.status}
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </article>
  );
}
