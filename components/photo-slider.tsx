"use client";

import { useReducer } from "react";
import { photoSlides } from "@/lib/content";
import { MediaBox } from "./media-box";
import { Label, cardBase } from "./ui";

const COUNT = photoSlides.length;

/** "animated" for pointer input; keyboard input jumps instantly (reduced motion is handled in CSS). */
type Motion = "animated" | "instant";
type State = { slide: number; motion: Motion };
type Event = { type: "prev" | "next"; motion: Motion } | { type: "go"; slide: number; motion: Motion };

function reducer(state: State, event: Event): State {
  switch (event.type) {
    case "prev":
      return { slide: (state.slide - 1 + COUNT) % COUNT, motion: event.motion };
    case "next":
      return { slide: (state.slide + 1) % COUNT, motion: event.motion };
    case "go":
      return event.slide === state.slide ? state : { slide: event.slide, motion: event.motion };
  }
}

/** Keyboard activation of a button dispatches a click with detail 0. */
const motionOf = (e: React.MouseEvent): Motion => (e.detail === 0 ? "instant" : "animated");

const control =
  "inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-inner text-label transition-transform duration-150 ease-out hover:border-line-strong hover:bg-hover hover:text-fg active:scale-[0.97] motion-reduce:transition-none lg:h-8 lg:w-8";

export function PhotoSlider({ className = "" }: { className?: string }) {
  const [state, send] = useReducer(reducer, { slide: 0, motion: "animated" });
  const current = photoSlides[state.slide];

  return (
    <section
      aria-roledescription="carousel"
      aria-labelledby="life-title"
      className={`${cardBase} flex flex-col gap-3 p-3 ${className}`}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") send({ type: "prev", motion: "instant" });
        else if (e.key === "ArrowRight") send({ type: "next", motion: "instant" });
        else return;
        e.preventDefault();
      }}
    >
      <div className="flex items-center justify-between gap-2 pl-1">
        <h2 id="life-title" className="text-base font-semibold text-fg">
          Life &amp; Photos
        </h2>
        <div className="flex items-center gap-1">
          <button type="button" aria-label="Previous slide" className={control} onClick={(e) => send({ type: "prev", motion: motionOf(e) })}>
            <span aria-hidden="true">←</span>
          </button>
          <ul className="flex">
            {photoSlides.map((frames, i) => (
              <li key={frames[0]}>
                <button
                  type="button"
                  aria-label={`Slide ${i + 1}: ${frames.join(" and ")}`}
                  aria-current={i === state.slide ? "true" : undefined}
                  className="slider-dot group/dot inline-flex h-10 w-6 items-center justify-center lg:h-8 lg:w-5"
                  onClick={(e) => send({ type: "go", slide: i, motion: motionOf(e) })}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${i === state.slide ? "bg-fg" : "bg-line-strong group-hover/dot:bg-label"}`}
                    aria-hidden="true"
                  />
                </button>
              </li>
            ))}
          </ul>
          <button type="button" aria-label="Next slide" className={control} onClick={(e) => send({ type: "next", motion: motionOf(e) })}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div className="min-h-[112px] flex-1 overflow-hidden rounded-xl">
        <div
          className={`flex h-full ${state.motion === "animated" ? "slider-track" : ""}`}
          style={{ transform: `translateX(-${state.slide * 100}%)` }}
        >
          {photoSlides.map((frames, i) => (
            <div
              key={frames[0]}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${COUNT}`}
              inert={i !== state.slide}
              className="grid h-full w-full shrink-0 grid-cols-2 gap-2"
            >
              {frames.map((label) => (
                <div key={label} className="photo min-h-0 overflow-hidden rounded-xl">
                  <div className="photo-media h-full">
                    <MediaBox label={label} ratio="fill" />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between px-1">
        <Label>Placeholders</Label>
        <p aria-live="polite" className="font-mono text-2xs tabular-nums text-micro">
          {state.slide + 1} / {COUNT}
          <span className="sr-only">: {current.join(" and ")}</span>
        </p>
      </div>
    </section>
  );
}
