import { get, list, put } from "@vercel/blob";
import {
  DEFAULT_CANVAS,
  isPng,
  MAX_SKETCH_BYTES,
  type SketchMark,
  validateMarkFields,
} from "./visitor-validate";

const COUNT_PATH = "visitors/count.json";
const MARKS_PREFIX = "marks/";

type CountFile = { count: number };

function blobReady() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim());
}

async function readJson<T>(pathname: string): Promise<T | null> {
  const result = await get(pathname, { access: "public", useCache: false });
  if (!result || result.statusCode !== 200 || !result.stream) return null;
  const text = await new Response(result.stream).text();
  return JSON.parse(text) as T;
}

async function writeJson(pathname: string, value: unknown, cacheControlMaxAge: number) {
  await put(pathname, JSON.stringify(value), {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge,
  });
}

export async function readVisitCount(): Promise<number> {
  if (!blobReady()) throw new Error("BLOB_READ_WRITE_TOKEN is not set");
  try {
    const data = await readJson<CountFile>(COUNT_PATH);
    const count = data?.count;
    return typeof count === "number" && Number.isFinite(count) && count >= 0 ? Math.trunc(count) : 0;
  } catch {
    return 0;
  }
}

export async function incrementVisitCount(): Promise<number> {
  const next = (await readVisitCount()) + 1;
  await writeJson(COUNT_PATH, { count: next } satisfies CountFile, 60);
  return next;
}

function isMark(value: unknown): value is SketchMark {
  if (!value || typeof value !== "object") return false;
  const mark = value as SketchMark;
  return (
    typeof mark.id === "string" &&
    typeof mark.name === "string" &&
    typeof mark.message === "string" &&
    typeof mark.imageUrl === "string" &&
    typeof mark.createdAt === "string"
  );
}

export async function listMarks(): Promise<SketchMark[]> {
  if (!blobReady()) throw new Error("BLOB_READ_WRITE_TOKEN is not set");
  const marks: SketchMark[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: MARKS_PREFIX, cursor, limit: 1000 });
    const jsonBlobs = page.blobs.filter((blob) => blob.pathname.endsWith(".json"));
    const loaded = await Promise.all(
      jsonBlobs.map(async (blob) => {
        try {
          const data = await readJson<unknown>(blob.pathname);
          return isMark(data) ? data : null;
        } catch {
          return null;
        }
      }),
    );
    for (const mark of loaded) if (mark) marks.push(mark);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  marks.sort((a, b) => (a.createdAt < b.createdAt ? 1 : a.createdAt > b.createdAt ? -1 : 0));
  return marks;
}

export async function saveMark(input: {
  name: string;
  message: string;
  png: Uint8Array;
}): Promise<SketchMark> {
  if (!blobReady()) throw new Error("BLOB_READ_WRITE_TOKEN is not set");
  const error = validateMarkFields(input.name, input.message);
  if (error) throw new Error(error);
  if (input.png.byteLength === 0 || input.png.byteLength > MAX_SKETCH_BYTES) {
    throw new Error("Sketch image is too large.");
  }
  if (!isPng(input.png)) throw new Error("Sketch must be a PNG image.");

  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const stamp = createdAt.replace(/[:.]/g, "-");
  const imagePath = `${MARKS_PREFIX}${stamp}-${id}.png`;
  const metaPath = `${MARKS_PREFIX}${stamp}-${id}.json`;

  const image = await put(imagePath, Buffer.from(input.png), {
    access: "public",
    addRandomSuffix: false,
    contentType: "image/png",
    cacheControlMaxAge: 60 * 60 * 24 * 30,
  });

  const mark: SketchMark = {
    id,
    name: input.name.trim(),
    message: input.message.trim(),
    imageUrl: image.url,
    createdAt,
  };
  await writeJson(metaPath, mark, 60);
  return mark;
}

export { DEFAULT_CANVAS };
