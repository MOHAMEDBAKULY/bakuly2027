/** Session-only visitor number and marks. The portfolio has no shared store for these. */

export const VISITOR_GOLD = "#f5c208";

const NUMBER_KEY = "bakuly.visitor.n";
const COUNT_KEY = "bakuly.visitor.count";
const DRAFT_KEY = "bakuly.visitor.draft";
const MARKS_KEY = "bakuly.visitor.marks";

export const CANVAS_SIZE = 512;
export const MAX_MARKS = 12;
export const MAX_STROKES = 80;
export const MAX_POINTS = 1200;
export const MAX_NAME = 24;
export const MAX_MESSAGE = 80;

export type Point = { x: number; y: number };
export type Stroke = { color: string; width: number; erase: boolean; points: Point[] };
export type SavedMark = {
  id: string;
  visitor: number;
  name: string;
  message: string;
  strokes: Stroke[];
};

function readJson(key: string): unknown {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* Quota or private mode: drawing still works in memory. */
  }
}

function isPoint(value: unknown): value is Point {
  if (!value || typeof value !== "object") return false;
  const p = value as Point;
  return typeof p.x === "number" && typeof p.y === "number" && Number.isFinite(p.x) && Number.isFinite(p.y);
}

function isStroke(value: unknown): value is Stroke {
  if (!value || typeof value !== "object") return false;
  const s = value as Stroke;
  return (
    typeof s.color === "string" &&
    typeof s.width === "number" &&
    typeof s.erase === "boolean" &&
    Array.isArray(s.points) &&
    s.points.every(isPoint)
  );
}

function clampStrokes(value: unknown): Stroke[] {
  if (!Array.isArray(value)) return [];
  return value.filter(isStroke).slice(0, MAX_STROKES).map((s) => ({
    color: s.color.slice(0, 16),
    width: Math.min(48, Math.max(1, s.width)),
    erase: s.erase,
    points: s.points.slice(0, MAX_POINTS).map((p) => ({
      x: Math.min(1, Math.max(0, p.x)),
      y: Math.min(1, Math.max(0, p.y)),
    })),
  }));
}

function clip(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** Same number for the tab session. Increments once per new session on this browser. */
export function readVisitorNumber(): number {
  try {
    const existing = Number(sessionStorage.getItem(NUMBER_KEY));
    if (Number.isInteger(existing) && existing > 0) return existing;
    const next = (Number(localStorage.getItem(COUNT_KEY)) || 0) + 1;
    const n = Number.isInteger(next) && next > 0 ? next : 1;
    localStorage.setItem(COUNT_KEY, String(n));
    sessionStorage.setItem(NUMBER_KEY, String(n));
    return n;
  } catch {
    return 1;
  }
}

export function readDraft(): Stroke[] {
  return clampStrokes(readJson(DRAFT_KEY));
}

export function writeDraft(strokes: Stroke[]) {
  writeJson(DRAFT_KEY, clampStrokes(strokes));
}

export function readMarks(): SavedMark[] {
  const raw = readJson(MARKS_KEY);
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item): item is SavedMark => {
      if (!item || typeof item !== "object") return false;
      const m = item as SavedMark;
      return typeof m.id === "string" && typeof m.visitor === "number" && Array.isArray(m.strokes);
    })
    .slice(0, MAX_MARKS)
    .map((m) => ({
      id: m.id.slice(0, 40),
      visitor: m.visitor,
      name: clip(m.name, MAX_NAME) || "Visitor",
      message: clip(m.message, MAX_MESSAGE),
      strokes: clampStrokes(m.strokes),
    }));
}

export function writeMarks(marks: SavedMark[]) {
  writeJson(MARKS_KEY, marks.slice(0, MAX_MARKS));
}

export function paintStrokes(ctx: CanvasRenderingContext2D, strokes: Stroke[], size: number, bg: string) {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const stroke of strokes) {
    if (stroke.points.length === 0) continue;
    ctx.strokeStyle = stroke.erase ? bg : stroke.color;
    ctx.fillStyle = ctx.strokeStyle;
    ctx.lineWidth = stroke.width;
    const first = stroke.points[0];
    if (stroke.points.length === 1) {
      ctx.beginPath();
      ctx.arc(first.x * size, first.y * size, stroke.width / 2, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }
    ctx.beginPath();
    ctx.moveTo(first.x * size, first.y * size);
    for (let i = 1; i < stroke.points.length; i++) {
      ctx.lineTo(stroke.points[i].x * size, stroke.points[i].y * size);
    }
    ctx.stroke();
  }
  ctx.restore();
}
