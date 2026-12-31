import { mkdir, open, readdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { BlobError, BlobPreconditionFailedError, get, list, put } from "@vercel/blob";

export const VISITOR_V2_PREFIX = "visitors/v2/";
const HEAD_PATH = `${VISITOR_V2_PREFIX}head.json`;
const SEQ_PREFIX = `${VISITOR_V2_PREFIX}seq/`;
const ASSIGN_RETRIES = 64;

type HeadFile = { count: number };
type SeqFile = { n: number };

export type VisitorCountStore = {
  readHead(): Promise<number>;
  tryClaim(n: number): Promise<boolean>;
  writeHeadBestEffort(n: number): Promise<void>;
  scanHead(): Promise<number>;
};

function blobReady() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim());
}

function seqPath(n: number) {
  return `${SEQ_PREFIX}${n}.json`;
}

function isConflict(error: unknown): boolean {
  if (error instanceof BlobPreconditionFailedError) return true;
  const message = error instanceof Error ? error.message : String(error);
  return /already exists|overwrite|conflict/i.test(message);
}

async function readJson<T>(pathname: string): Promise<T | null> {
  const result = await get(pathname, { access: "public", useCache: false });
  if (!result || result.statusCode !== 200 || !result.stream) return null;
  const text = await new Response(result.stream).text();
  return JSON.parse(text) as T;
}

function parseCount(value: unknown): number {
  if (!value || typeof value !== "object") return 0;
  const count = (value as HeadFile).count;
  return typeof count === "number" && Number.isFinite(count) && count >= 0 ? Math.trunc(count) : 0;
}

let cachedHead = 0;

export function createBlobVisitorCountStore(): VisitorCountStore {
  return {
    async readHead() {
      if (!blobReady()) throw new Error("BLOB_READ_WRITE_TOKEN is not set");
      try {
        const data = await readJson<HeadFile>(HEAD_PATH);
        const count = parseCount(data);
        cachedHead = Math.max(cachedHead, count);
        return cachedHead;
      } catch {
        return cachedHead;
      }
    },

    async tryClaim(n: number) {
      if (!blobReady()) throw new Error("BLOB_READ_WRITE_TOKEN is not set");
      try {
        await put(seqPath(n), JSON.stringify({ n } satisfies SeqFile), {
          access: "public",
          addRandomSuffix: false,
          allowOverwrite: false,
          contentType: "application/json",
          cacheControlMaxAge: 60,
        });
        return true;
      } catch (error) {
        if (isConflict(error) || (error instanceof BlobError && isConflict(error))) return false;
        throw error;
      }
    },

    async writeHeadBestEffort(n: number) {
      cachedHead = Math.max(cachedHead, n);
      if (!blobReady()) return;
      try {
        const current = await readJson<HeadFile>(HEAD_PATH);
        const next = Math.max(parseCount(current), n);
        await put(HEAD_PATH, JSON.stringify({ count: next } satisfies HeadFile), {
          access: "public",
          addRandomSuffix: false,
          allowOverwrite: true,
          contentType: "application/json",
          cacheControlMaxAge: 60,
        });
        cachedHead = Math.max(cachedHead, next);
      } catch {
        // Head is a fast-path cache. Sequence files remain the source of truth.
      }
    },

    async scanHead() {
      if (!blobReady()) throw new Error("BLOB_READ_WRITE_TOKEN is not set");
      let max = cachedHead;
      let cursor: string | undefined;
      do {
        const page = await list({ prefix: SEQ_PREFIX, cursor, limit: 1000 });
        for (const blob of page.blobs) {
          const match = blob.pathname.match(/\/seq\/(\d+)\.json$/);
          if (!match) continue;
          const n = Number(match[1]);
          if (Number.isSafeInteger(n) && n > max) max = n;
        }
        cursor = page.hasMore ? page.cursor : undefined;
      } while (cursor);
      cachedHead = Math.max(cachedHead, max);
      return max;
    },
  };
}

export function createMemoryVisitorCountStore(options?: {
  claimed?: Iterable<number>;
  head?: number;
  claimDelayMs?: number;
}): VisitorCountStore {
  const claimed = new Set(options?.claimed ?? []);
  let head = options?.head ?? (claimed.size ? Math.max(...claimed) : 0);
  const delay = options?.claimDelayMs ?? 0;

  return {
    async readHead() {
      return head;
    },
    async tryClaim(n: number) {
      if (delay > 0) await new Promise((resolve) => setTimeout(resolve, delay));
      if (claimed.has(n)) return false;
      claimed.add(n);
      return true;
    },
    async writeHeadBestEffort(n: number) {
      head = Math.max(head, n);
    },
    async scanHead() {
      return claimed.size ? Math.max(...claimed) : 0;
    },
  };
}

export async function readVisitorTotal(store: VisitorCountStore): Promise<number> {
  const head = await store.readHead();
  if (head > 0) return head;
  return store.scanHead();
}

export async function assignNextVisitorNumber(store: VisitorCountStore): Promise<number> {
  let start = (await store.readHead()) + 1;

  for (let round = 0; round < 3; round += 1) {
    for (let offset = 0; offset < ASSIGN_RETRIES; offset += 1) {
      const n = start + offset;
      const claimed = await store.tryClaim(n);
      if (claimed) {
        await store.writeHeadBestEffort(n);
        return n;
      }
    }
    const scanned = await store.scanHead();
    start = Math.max(start + ASSIGN_RETRIES, scanned + 1);
  }

  throw new Error("Could not assign a visitor number");
}

function localStoreDir() {
  return join(tmpdir(), "bakuly2027-visitors-v2");
}

export function createFileVisitorCountStore(dir = localStoreDir()): VisitorCountStore {
  const seqDir = join(dir, "seq");
  const headPath = join(dir, "head.json");

  async function ensure() {
    await mkdir(seqDir, { recursive: true });
  }

  return {
    async readHead() {
      await ensure();
      try {
        return parseCount(JSON.parse(await readFile(headPath, "utf8")));
      } catch {
        return 0;
      }
    },
    async tryClaim(n: number) {
      await ensure();
      try {
        const handle = await open(join(seqDir, `${n}.json`), "wx");
        await handle.writeFile(JSON.stringify({ n } satisfies SeqFile));
        await handle.close();
        return true;
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code === "EEXIST") return false;
        throw error;
      }
    },
    async writeHeadBestEffort(n: number) {
      await ensure();
      let current = 0;
      try {
        current = parseCount(JSON.parse(await readFile(headPath, "utf8")));
      } catch {
        current = 0;
      }
      await writeFile(headPath, JSON.stringify({ count: Math.max(current, n) } satisfies HeadFile));
    },
    async scanHead() {
      await ensure();
      const names = await readdir(seqDir);
      let max = 0;
      for (const name of names) {
        const match = name.match(/^(\d+)\.json$/);
        if (!match) continue;
        const n = Number(match[1]);
        if (Number.isSafeInteger(n) && n > max) max = n;
      }
      return max;
    },
  };
}

export function getVisitorCountStore(): VisitorCountStore {
  if (blobReady()) return createBlobVisitorCountStore();
  if (process.env.NODE_ENV !== "production") return createFileVisitorCountStore();
  throw new Error("BLOB_READ_WRITE_TOKEN is not set");
}
