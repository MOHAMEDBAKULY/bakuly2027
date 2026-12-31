"use client";

import { usePortfolio } from "./break-ui-provider";
import { cardBase, cardHover } from "./ui";

export function PlaygroundView() {
  const { experiments } = usePortfolio();
  return (
    <section aria-labelledby="playground-title" className="pb-8 pt-4 md:pt-6">
      <div className="mb-3 flex items-center gap-3 lg:mb-4">
        <h1 id="playground-title" className="text-lg font-medium text-fg md:text-xl">
          Playground
        </h1>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </div>
      {experiments.length === 0 ? (
        <p className="text-sm text-label">No experiments yet</p>
      ) : (
      <ul className="grid grid-cols-1 gap-3 md:grid-cols-3 lg:gap-4">
        {experiments.map((experiment) => (
          <li key={experiment.name}>
            <a
              href={experiment.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${cardBase} ${cardHover} pressable flex min-h-[148px] min-w-0 flex-col justify-between gap-6 p-4`}
            >
              <span className="flex min-w-0 items-center justify-between gap-3">
                <span title={experiment.name} className="min-w-0 truncate text-base font-normal text-fg">
                  {experiment.name}
                </span>
                <span aria-hidden="true" className="shrink-0 text-micro">
                  ↗
                </span>
              </span>
              {experiment.status ? <span className="font-mono text-2xs text-label">{experiment.status}</span> : null}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
      )}
    </section>
  );
}
