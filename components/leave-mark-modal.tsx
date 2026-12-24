"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { wordCount } from "@/lib/ordinal";
import {
  CANVAS_SIZE,
  DEFAULT_CANVAS,
  INKS,
  MESSAGE_WORD_LIMIT,
  NAME_WORD_LIMIT,
  type SketchMark,
  validateMarkFields,
} from "@/lib/visitor-validate";

type Point = { x: number; y: number };
type Stroke = { color: string; size: number; erase: boolean; points: Point[] };
type Snapshot = { background: string; strokes: Stroke[] };

const iconBtn =
  "pressable inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-label hover:bg-hover hover:text-fg disabled:opacity-40";

function cloneStrokes(strokes: Stroke[]): Stroke[] {
  return strokes.map((stroke) => ({ ...stroke, points: stroke.points.map((point) => ({ ...point })) }));
}

function canvasLogicalHeight(canvas: HTMLCanvasElement) {
  const rect = canvas.getBoundingClientRect();
  if (rect.width < 1) return CANVAS_SIZE;
  return Math.max(1, Math.round(CANVAS_SIZE * (rect.height / rect.width)));
}

function syncCanvasBitmap(canvas: HTMLCanvasElement) {
  const nextH = canvasLogicalHeight(canvas);
  if (canvas.width !== CANVAS_SIZE || canvas.height !== nextH) {
    canvas.width = CANVAS_SIZE;
    canvas.height = nextH;
  }
}

function paint(canvas: HTMLCanvasElement, background: string, strokes: Stroke[]) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const stroke of strokes) {
    ctx.strokeStyle = stroke.erase ? background : stroke.color;
    ctx.lineWidth = stroke.size;
    ctx.beginPath();
    const [first, ...rest] = stroke.points;
    if (!first) continue;
    ctx.moveTo(first.x * canvas.width, first.y * canvas.height);
    if (rest.length === 0) ctx.lineTo(first.x * canvas.width + 0.01, first.y * canvas.height);
    for (const point of rest) ctx.lineTo(point.x * canvas.width, point.y * canvas.height);
    ctx.stroke();
  }
  ctx.restore();
}

export function LeaveMarkModal({
  onClose,
  onSaved,
}: {
  onClose: () => void;
  onSaved: (mark: SketchMark) => void;
}) {
  const titleId = useId();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [background, setBackground] = useState(DEFAULT_CANVAS);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [redo, setRedo] = useState<Snapshot[]>([]);
  const [past, setPast] = useState<Snapshot[]>([]);
  const [ink, setInk] = useState<(typeof INKS)[number]["value"]>(INKS[0].value);
  const [size, setSize] = useState(18);
  const [eraser, setEraser] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const draw = () => {
      syncCanvasBitmap(canvas);
      paint(canvas, background, strokes);
    };
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [background, strokes]);

  const snapshot = (): Snapshot => ({ background, strokes: cloneStrokes(strokes) });

  const commit = (next: Snapshot) => {
    setPast((items) => [...items, snapshot()]);
    setRedo([]);
    setBackground(next.background);
    setStrokes(next.strokes);
  };

  const pointFromEvent = (event: React.PointerEvent<HTMLCanvasElement>): Point => {
    const canvas = event.currentTarget;
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) / rect.width,
      y: (event.clientY - rect.top) / rect.height,
    };
  };

  const onPointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    drawing.current = true;
    const point = pointFromEvent(event);
    setPast((items) => [...items, snapshot()]);
    setRedo([]);
    setStrokes((items) => [...items, { color: ink, size, erase: eraser, points: [point] }]);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const point = pointFromEvent(event);
    setStrokes((items) => {
      const last = items[items.length - 1];
      if (!last) return items;
      return [...items.slice(0, -1), { ...last, points: [...last.points, point] }];
    });
  };

  const endStroke = () => {
    drawing.current = false;
  };

  const undo = () => {
    const previous = past[past.length - 1];
    if (!previous) return;
    setRedo((items) => [...items, snapshot()]);
    setPast((items) => items.slice(0, -1));
    setBackground(previous.background);
    setStrokes(previous.strokes);
  };

  const redoStroke = () => {
    const next = redo[redo.length - 1];
    if (!next) return;
    setPast((items) => [...items, snapshot()]);
    setRedo((items) => items.slice(0, -1));
    setBackground(next.background);
    setStrokes(next.strokes);
  };

  const resetCanvas = () => {
    if (strokes.length === 0) return;
    commit({ background, strokes: [] });
  };

  const changeBackground = (color: string) => {
    commit({ background: color, strokes: [] });
  };

  const save = async () => {
    const fieldError = validateMarkFields(name, message);
    if (fieldError) {
      setError(fieldError);
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    setSaving(true);
    setError(null);
    try {
      const exportCanvas = document.createElement("canvas");
      exportCanvas.width = CANVAS_SIZE;
      exportCanvas.height = CANVAS_SIZE;
      const exportCtx = exportCanvas.getContext("2d");
      if (!exportCtx) throw new Error("Could not save the sketch.");
      exportCtx.fillStyle = background;
      exportCtx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      const drawH = Math.min(CANVAS_SIZE, canvas.height);
      exportCtx.drawImage(canvas, 0, Math.round((CANVAS_SIZE - drawH) / 2), CANVAS_SIZE, drawH);
      const blob = await new Promise<Blob | null>((resolve) => exportCanvas.toBlob(resolve, "image/png"));
      if (!blob) throw new Error("Could not save the sketch.");
      const form = new FormData();
      form.set("name", name);
      form.set("message", message);
      form.set("sketch", blob, "sketch.png");
      const res = await fetch("/api/sketches", { method: "POST", body: form });
      const data = (await res.json()) as { mark?: SketchMark; error?: string };
      if (!res.ok || !data.mark) throw new Error(data.error || "Could not save the sketch.");
      onSaved(data.mark);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save the sketch.");
      setSaving(false);
    }
  };

  const inkButtons = (
    <div className="flex items-center gap-[3px]" role="group" aria-label="Ink">
      {INKS.map((color) => {
        const selected = ink === color.value && !eraser;
        return (
          <button
            key={color.id}
            type="button"
            aria-label={color.label}
            aria-pressed={selected}
            className={`h-4 w-4 shrink-0 rounded-full border ${selected ? "border-fg ring-2 ring-fg ring-offset-1 ring-offset-[#111111]" : "border-line-strong"}`}
            style={{ background: color.value }}
            onClick={() => {
              setInk(color.value);
              setEraser(false);
              setPaletteOpen(false);
            }}
          />
        );
      })}
    </div>
  );

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden px-3 py-2">
      <button type="button" aria-label="Close" className="absolute inset-0 bg-black/80" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 flex max-h-[calc(100dvh-1rem)] w-full max-w-[540px] flex-col overflow-hidden rounded-2xl border border-[rgb(255_255_255_/_0.1)] bg-card p-2.5 md:rounded-[20px] md:p-3"
      >
        <div className="mb-2 flex shrink-0 items-center justify-between gap-3">
          <h2 id={titleId} className="text-lg font-medium text-fg">
            Leave your mark
          </h2>
          <button type="button" aria-label="Close" className={`${iconBtn} border border-line`} onClick={onClose}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className="relative mb-2 shrink-0">
          <div className="flex h-10 items-center gap-1.5 rounded-[14px] border border-[rgb(255_255_255_/_0.1)] bg-[#111111] px-2 md:h-[42px]">
            <div className="flex items-center gap-1 md:hidden">
              <span className="h-4 w-4 rounded-full border border-line-strong" style={{ background: ink }} aria-hidden="true" />
              <button
                type="button"
                aria-label="Choose color"
                aria-expanded={paletteOpen}
                className={iconBtn}
                onClick={() => setPaletteOpen((open) => !open)}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>
            <div className="hidden md:block">{inkButtons}</div>
            <span className="h-3 w-px shrink-0 bg-[rgb(255_255_255_/_0.2)]" aria-hidden="true" />
            <label
              className="relative inline-flex h-4 w-5 shrink-0 cursor-pointer overflow-hidden rounded-[4px] border border-[rgb(255_255_255_/_0.45)] md:h-[18px] md:w-[22px]"
              title="Canvas background"
            >
              <span className="sr-only">Canvas background</span>
              <input
                type="color"
                value={background}
                aria-label="Canvas background"
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                onChange={(event) => changeBackground(event.target.value)}
              />
              <span className="block h-full w-full" style={{ background }} />
            </label>
            <span className="hidden h-3.5 w-px shrink-0 bg-[rgb(255_255_255_/_0.15)] md:block" aria-hidden="true" />
            <label className="flex min-w-0 shrink items-center gap-1 text-xs text-label">
              Size
              <input
                type="range"
                min={1}
                max={60}
                value={size}
                aria-label="Size"
                className="h-8 w-12 accent-fg md:w-[60px]"
                onChange={(event) => setSize(Number(event.target.value))}
              />
              <span className="w-7 font-mono text-2xs tabular-nums text-label">{size}px</span>
            </label>
            <div className="ml-auto flex items-center">
              <button type="button" aria-label="Undo" className={iconBtn} onClick={undo} disabled={past.length === 0}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M9 14 4 9l5-5" />
                  <path d="M4 9h10a6 6 0 1 1 0 12h-3" />
                </svg>
              </button>
              <button type="button" aria-label="Redo" className={iconBtn} onClick={redoStroke} disabled={redo.length === 0}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="m15 14 5-5-5-5" />
                  <path d="M20 9H10a6 6 0 1 0 0 12h3" />
                </svg>
              </button>
              <button type="button" aria-label="Reset canvas" className={iconBtn} onClick={resetCanvas}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M3 12a9 9 0 1 0 3-6.7" />
                  <path d="M3 4v5h5" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Eraser"
                aria-pressed={eraser}
                className={`${iconBtn} ${eraser ? "bg-hover-2 text-fg" : ""}`}
                onClick={() => setEraser((value) => !value)}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="m7 21-4-4 11-11 4 4-11 11z" />
                  <path d="m14 6 4 4" />
                  <path d="M5 21h14" />
                </svg>
              </button>
            </div>
          </div>
          {paletteOpen ? <div className="mt-2 md:hidden">{inkButtons}</div> : null}
        </div>

        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          className="mb-2 block h-[min(14.5rem,30dvh)] w-full min-h-[8rem] shrink cursor-crosshair rounded-2xl md:h-[min(20rem,38dvh)]"
          style={{ touchAction: "none", background }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endStroke}
          onPointerCancel={endStroke}
        />

        <label className="sr-only" htmlFor="visitor-name">
          Your name
        </label>
        <input
          id="visitor-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="name"
          placeholder="Your name"
          className="h-12 w-full shrink-0 rounded-xl border border-line-strong bg-inner px-3 text-base text-fg outline-none placeholder:text-label"
        />
        <p className="mb-2 mt-1 shrink-0 text-right font-mono text-2xs tabular-nums text-micro">
          {wordCount(name)}/{NAME_WORD_LIMIT} words
        </p>

        <label className="sr-only" htmlFor="visitor-message">
          Leave a message...
        </label>
        <textarea
          id="visitor-message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Leave a message..."
          rows={3}
          className="h-16 w-full shrink-0 resize-none rounded-xl border border-line-strong bg-inner px-3 py-2.5 text-base text-fg outline-none placeholder:text-label"
        />
        <p className="mt-1 shrink-0 text-right font-mono text-2xs tabular-nums text-micro">
          {wordCount(message)}/{MESSAGE_WORD_LIMIT} words
        </p>

        {error ? <p className="mt-2 shrink-0 text-sm text-[#ef4444]">{error}</p> : null}

        <div className="mt-3 flex shrink-0 justify-end gap-2">
          <button
            type="button"
            className="pressable inline-flex h-11 items-center rounded-full border border-line-strong px-4 text-sm font-medium text-fg"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="button"
            className="pressable inline-flex h-11 items-center rounded-full bg-fg px-4 text-sm font-medium text-canvas disabled:opacity-60"
            onClick={() => void save()}
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Sketch"}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
