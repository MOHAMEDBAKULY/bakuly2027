"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  CANVAS_SIZE,
  MAX_MARKS,
  MAX_MESSAGE,
  MAX_NAME,
  MAX_POINTS,
  MAX_STROKES,
  VISITOR_GOLD,
  paintStrokes,
  readDraft,
  readMarks,
  readVisitorNumber,
  writeDraft,
  writeMarks,
  type Point,
  type SavedMark,
  type Stroke,
} from "@/lib/visitor-session";

const PAPER = "#ececec";
const COLORS = [
  { name: "Ink", value: "#111111" },
  { name: "White", value: "#fafafa" },
  { name: "Gold", value: VISITOR_GOLD },
  { name: "Red", value: "#ef4444" },
  { name: "Orange", value: "#f97316" },
  { name: "Green", value: "#16a34a" },
  { name: "Sky", value: "#38bdf8" },
  { name: "Violet", value: "#a78bfa" },
] as const;

type Tool = "pen" | "eraser";

const toolBtn =
  "pressable inline-flex h-10 min-w-10 items-center justify-center rounded-lg border border-line bg-inner px-2.5 text-xs text-fg lg:h-8";

function pointFromEvent(canvas: HTMLCanvasElement, event: PointerEvent): Point {
  const rect = canvas.getBoundingClientRect();
  return {
    x: Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)),
    y: Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)),
  };
}

export function VisitorDraw() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const strokesRef = useRef<Stroke[]>([]);
  const redoRef = useRef<Stroke[]>([]);
  const [visitor, setVisitor] = useState<number | null>(null);
  const [marks, setMarks] = useState<SavedMark[]>([]);
  const [color, setColor] = useState<string>(COLORS[0].value);
  const [tool, setTool] = useState<Tool>("pen");
  const [width, setWidth] = useState(10);
  const [cursor, setCursor] = useState<Point>({ x: 0.5, y: 0.5 });
  const [inking, setInking] = useState(false);
  const [keyboardCursor, setKeyboardCursor] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [canRedo, setCanRedo] = useState(false);

  const redraw = useCallback((next: Stroke[]) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    paintStrokes(ctx, next, canvas.width, PAPER);
  }, []);

  const commit = useCallback(
    (next: Stroke[], keepRedo = false) => {
      strokesRef.current = next;
      if (!keepRedo) {
        redoRef.current = [];
        setCanRedo(false);
      }
      writeDraft(next);
      redraw(next);
    },
    [redraw],
  );

  useEffect(() => {
    const draft = readDraft();
    strokesRef.current = draft;
    setVisitor(readVisitorNumber());
    setMarks(readMarks());
    redraw(draft);
  }, [redraw]);

  const startStroke = (point: Point) => {
    if (strokesRef.current.length >= MAX_STROKES) return;
    drawingRef.current = true;
    redoRef.current = [];
    setCanRedo(false);
    const stroke: Stroke = {
      color,
      width: tool === "eraser" ? Math.max(width, 16) : width,
      erase: tool === "eraser",
      points: [point],
    };
    const next = [...strokesRef.current, stroke];
    strokesRef.current = next;
    redraw(next);
  };

  const extendStroke = (point: Point) => {
    if (!drawingRef.current) return;
    const current = strokesRef.current;
    const last = current[current.length - 1];
    if (!last || last.points.length >= MAX_POINTS) return;
    const prev = last.points[last.points.length - 1];
    if (prev && Math.hypot(point.x - prev.x, point.y - prev.y) < 0.002) return;
    const updated: Stroke = { ...last, points: [...last.points, point] };
    const next = [...current.slice(0, -1), updated];
    strokesRef.current = next;
    redraw(next);
  };

  const endStroke = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    writeDraft(strokesRef.current);
  };

  const undo = () => {
    const current = strokesRef.current;
    if (current.length === 0) return;
    const last = current[current.length - 1];
    redoRef.current = [...redoRef.current, last];
    setCanRedo(true);
    commit(current.slice(0, -1), true);
  };

  const redo = () => {
    const last = redoRef.current[redoRef.current.length - 1];
    if (!last) return;
    redoRef.current = redoRef.current.slice(0, -1);
    setCanRedo(redoRef.current.length > 0);
    commit([...strokesRef.current, last], true);
  };

  const revealSave = () => {
    const block = document.getElementById("visitor-save");
    const dock = document.querySelector("[data-dock]");
    if (!block || !dock) return;
    if (block.getBoundingClientRect().bottom > dock.getBoundingClientRect().top - 8) {
      block.scrollIntoView({ block: "end", inline: "nearest" });
    }
  };

  const save = () => {
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (strokesRef.current.length === 0) {
      setError("Draw something before saving.");
      return;
    }
    if (!trimmedName) {
      setError("Write your name.");
      return;
    }
    if (!trimmedMessage) {
      setError("Leave a message.");
      return;
    }
    const nextMarks = [
      {
        id: `${Date.now()}`,
        visitor: visitor ?? 1,
        name: trimmedName.slice(0, MAX_NAME),
        message: trimmedMessage.slice(0, MAX_MESSAGE),
        strokes: strokesRef.current,
      },
      ...readMarks(),
    ].slice(0, MAX_MARKS);
    writeMarks(nextMarks);
    setMarks(nextMarks);
    commit([]);
    setName("");
    setMessage("");
    setError("");
    setInking(false);
  };

  const onCanvasKey = (event: React.KeyboardEvent<HTMLCanvasElement>) => {
    setKeyboardCursor(true);
    const step = event.shiftKey ? 0.06 : 0.02;
    let next = cursor;
    if (event.key === "ArrowLeft") next = { x: Math.max(0, cursor.x - step), y: cursor.y };
    else if (event.key === "ArrowRight") next = { x: Math.min(1, cursor.x + step), y: cursor.y };
    else if (event.key === "ArrowUp") next = { x: cursor.x, y: Math.max(0, cursor.y - step) };
    else if (event.key === "ArrowDown") next = { x: cursor.x, y: Math.min(1, cursor.y + step) };
    else if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      if (inking) {
        extendStroke(cursor);
        endStroke();
        setInking(false);
      } else {
        startStroke(cursor);
        setInking(true);
      }
      return;
    } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "z") {
      event.preventDefault();
      if (event.shiftKey) redo();
      else undo();
      return;
    } else {
      return;
    }
    event.preventDefault();
    setCursor(next);
    if (inking) extendStroke(next);
  };

  return (
    <div className="visitors-page flex flex-col gap-4 pt-4 md:pt-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-3xl font-medium tracking-[-0.02em] text-fg md:text-4xl">Leave your mark</h1>
          <p className="mt-2 max-w-[42rem] text-sm text-body">
            Draw on the pad, sign it, and save the sketch. Marks stay in this browser for the visit.
          </p>
          <p className="mt-1 font-mono text-2xs tabular-nums text-micro">
            {visitor == null ? "Visitor number —" : `Visitor number ${visitor}`}
          </p>
        </div>
        <Link
          href="/"
          className="pressable inline-flex h-10 shrink-0 items-center rounded-full border border-line px-3 text-xs font-medium text-fg lg:h-8"
        >
          Close
        </Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,20rem)] lg:items-start">
        <section className="flex flex-col gap-3 rounded-2xl border border-line bg-card p-3 sm:p-4" aria-labelledby="sketch-title">
          <h2 id="sketch-title" className="sr-only">
            Sketch pad
          </h2>
          <div className="flex flex-wrap items-center gap-1.5">
            {COLORS.map((swatch) => (
              <button
                key={swatch.value}
                type="button"
                aria-label={`${swatch.name} ink`}
                aria-pressed={tool === "pen" && color === swatch.value}
                onClick={() => {
                  setColor(swatch.value);
                  setTool("pen");
                }}
                className={`pressable grid h-10 w-10 place-items-center rounded-lg border lg:h-8 lg:w-8 ${
                  tool === "pen" && color === swatch.value ? "border-fg" : "border-line"
                }`}
              >
                <span
                  className="block h-4 w-4 rounded-full border border-line-strong"
                  style={{ backgroundColor: swatch.value }}
                />
              </button>
            ))}
            <button
              type="button"
              aria-pressed={tool === "eraser"}
              onClick={() => setTool("eraser")}
              className={`${toolBtn} ${tool === "eraser" ? "border-fg" : ""}`}
            >
              Eraser
            </button>
            <button type="button" onClick={undo} className={toolBtn}>
              Undo
            </button>
            <button type="button" onClick={redo} className={toolBtn} disabled={!canRedo}>
              Rewind
            </button>
          </div>

          <label className="flex items-center gap-2 text-xs text-label">
            Size
            <input
              type="range"
              min={2}
              max={28}
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
              className="h-10 min-w-0 flex-1 accent-visitor lg:h-8"
            />
            <span className="w-[3ch] font-mono tabular-nums text-micro">{width}</span>
          </label>

          <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(14rem,16rem)] lg:items-start">
            <div className="relative mx-auto aspect-square w-full max-w-[min(100%,calc(100dvh-22rem))] overflow-hidden rounded-xl border border-line bg-[#ececec] lg:max-w-none">
              <canvas
                ref={canvasRef}
                width={CANVAS_SIZE}
                height={CANVAS_SIZE}
                tabIndex={0}
                aria-label="Drawing canvas. Arrow keys move the cursor. Space or Enter starts and stops a stroke."
                className="block h-full w-full touch-none"
                onPointerDown={(event) => {
                  setKeyboardCursor(false);
                  event.currentTarget.setPointerCapture(event.pointerId);
                  startStroke(pointFromEvent(event.currentTarget, event.nativeEvent));
                }}
                onPointerMove={(event) => {
                  if (!drawingRef.current) return;
                  extendStroke(pointFromEvent(event.currentTarget, event.nativeEvent));
                }}
                onPointerUp={(event) => {
                  if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                    event.currentTarget.releasePointerCapture(event.pointerId);
                  }
                  endStroke();
                }}
                onPointerCancel={(event) => {
                  if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                    event.currentTarget.releasePointerCapture(event.pointerId);
                  }
                  endStroke();
                }}
                onKeyDown={onCanvasKey}
              />
              {keyboardCursor ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-canvas bg-visitor"
                  style={{ left: `${cursor.x * 100}%`, top: `${cursor.y * 100}%` }}
                />
              ) : null}
            </div>

            <div id="visitor-save" className="flex flex-col gap-3">
              <label className="flex flex-col gap-1 text-xs text-label">
                Your name
                <input
                  value={name}
                  maxLength={MAX_NAME}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError("");
                  }}
                  autoComplete="nickname"
                  onFocus={revealSave}
                  className="h-10 rounded-lg border border-line bg-inner px-3 text-sm text-fg outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg"
                />
              </label>
              <label className="flex flex-col gap-1 text-xs text-label">
                Leave a message
                <textarea
                  value={message}
                  maxLength={MAX_MESSAGE}
                  rows={3}
                  onFocus={revealSave}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setError("");
                  }}
                  className="resize-none rounded-lg border border-line bg-inner px-3 py-2 text-sm text-fg outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg"
                />
              </label>
              <p className="min-h-4 text-xs text-visitor" role="status">
                {error}
              </p>
              <button
                type="button"
                onClick={save}
                onFocus={revealSave}
                className="pressable inline-flex h-10 items-center justify-center rounded-lg bg-visitor px-3 text-xs font-medium text-canvas lg:h-8"
              >
                Save sketch
              </button>
            </div>
          </div>
        </section>

        <section aria-labelledby="marks-title">
          <h2 id="marks-title" className="mb-3 text-base font-medium text-fg">
            Marks from this visit
          </h2>
          {marks.length === 0 ? (
            <p className="text-sm text-label">Saved sketches from this visit show up here.</p>
          ) : (
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {marks.map((mark) => (
                <li key={mark.id} className="overflow-hidden rounded-2xl border border-line bg-card">
                  <MarkThumb strokes={mark.strokes} />
                  <div className="flex flex-col gap-0.5 p-3">
                    <p className="truncate text-sm text-fg">{mark.name}</p>
                    <p className="line-clamp-2 text-xs text-label">{mark.message}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

function MarkThumb({ strokes }: { strokes: Stroke[] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    paintStrokes(ctx, strokes, canvas.width, PAPER);
  }, [strokes]);
  return <canvas ref={ref} width={256} height={256} className="block aspect-square h-auto w-full" aria-hidden="true" />;
}
