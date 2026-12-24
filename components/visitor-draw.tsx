"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  CANVAS_SIZE,
  MAX_MARKS,
  MAX_POINTS,
  MAX_STROKES,
  VISITOR_GOLD,
  paintStrokes,
  readDraft,
  readMarks,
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
  { name: "Green", value: "#16a34a" },
  { name: "Sky", value: "#38bdf8" },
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

export function VisitorDraw({ visitor, onClose }: { visitor: number; onClose: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const strokesRef = useRef<Stroke[]>([]);
  const [marks, setMarks] = useState<SavedMark[]>([]);
  const [color, setColor] = useState<string>(COLORS[0].value);
  const [tool, setTool] = useState<Tool>("pen");
  const [width, setWidth] = useState(10);
  const [cursor, setCursor] = useState<Point>({ x: 0.5, y: 0.5 });
  const [inking, setInking] = useState(false);
  const [keyboardCursor, setKeyboardCursor] = useState(false);

  const redraw = useCallback((next: Stroke[]) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    paintStrokes(ctx, next, canvas.width, PAPER);
  }, []);

  const commit = useCallback(
    (next: Stroke[]) => {
      strokesRef.current = next;
      writeDraft(next);
      redraw(next);
    },
    [redraw],
  );

  useEffect(() => {
    const draft = readDraft();
    strokesRef.current = draft;
    setMarks(readMarks());
    redraw(draft);
    canvasRef.current?.focus({ preventScroll: true });
  }, [redraw]);

  const startStroke = (point: Point) => {
    if (strokesRef.current.length >= MAX_STROKES) return;
    drawingRef.current = true;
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

  const undo = () => commit(strokesRef.current.slice(0, -1));
  const clear = () => commit([]);

  const save = () => {
    if (strokesRef.current.length === 0) return;
    const nextMarks = [
      { id: `${Date.now()}`, visitor, strokes: strokesRef.current },
      ...readMarks(),
    ].slice(0, MAX_MARKS);
    writeMarks(nextMarks);
    setMarks(nextMarks);
    commit([]);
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
      undo();
      return;
    } else {
      return;
    }
    event.preventDefault();
    setCursor(next);
    if (inking) extendStroke(next);
  };

  return (
    <div className="flex w-[min(100vw-1.5rem,26rem)] flex-col gap-3 rounded-2xl border border-line bg-card p-3 text-fg sm:p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 id="visitor-draw-title" className="text-base font-medium text-fg">
          Draw
        </h2>
        <button type="button" onClick={onClose} aria-label="Close drawing" className={toolBtn}>
          Close
        </button>
      </div>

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
        <button type="button" onClick={clear} className={toolBtn}>
          Clear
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

      <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-line bg-[#ececec]">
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

      <div className="flex items-center justify-between gap-2">
        <p className="font-mono text-2xs tabular-nums text-micro">Visitor {visitor}</p>
        <button
          type="button"
          onClick={save}
          className="pressable inline-flex h-10 items-center rounded-lg bg-visitor px-3 text-xs font-medium text-canvas lg:h-8"
        >
          Save mark
        </button>
      </div>

      {/* Two reserved rows: eight session marks never change the dialog size. */}
      <ul className="grid grid-cols-4 grid-rows-2 gap-2" aria-label="Marks saved this session">
        {Array.from({ length: MAX_MARKS }, (_, i) => {
          const mark = marks[i];
          return (
            <li key={mark?.id ?? `slot-${i}`} className="aspect-square overflow-hidden rounded-lg border border-line bg-inner">
              {mark ? <MarkThumb strokes={mark.strokes} /> : null}
            </li>
          );
        })}
      </ul>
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
  return <canvas ref={ref} width={128} height={128} className="block h-full w-full object-contain" aria-hidden="true" />;
}
