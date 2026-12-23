import "server-only";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

export class StorageUnavailableError extends Error {
  constructor(cause?: unknown) {
    super("Storage is not available on this server.");
    this.name = "StorageUnavailableError";
    this.cause = cause;
  }
}

/** Minimal persistence contract so the JSON file store can later be swapped for a database. */
export interface CollectionStore<T> {
  all(): Promise<T[]>;
  insert(record: T): Promise<T>;
}

export interface KeyValueStore<T> {
  get(key: string): Promise<T | undefined>;
  set(key: string, value: T): Promise<void>;
}

const DATA_DIR = path.join(process.cwd(), ".data");
const queues = new Map<string, Promise<unknown>>();

/** Serialises writes per file so concurrent requests cannot clobber each other. */
function enqueue<R>(file: string, task: () => Promise<R>): Promise<R> {
  const previous = queues.get(file) ?? Promise.resolve();
  const next = previous.then(task, task);
  queues.set(file, next.catch(() => undefined));
  return next;
}

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    return JSON.parse(await readFile(file, "utf8")) as T;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return fallback;
    throw new StorageUnavailableError(error);
  }
}

async function writeJson(file: string, data: unknown) {
  try {
    await mkdir(DATA_DIR, { recursive: true });
    const temp = `${file}.${process.pid}.tmp`;
    await writeFile(temp, JSON.stringify(data, null, 2), "utf8");
    await rename(temp, file);
  } catch (error) {
    throw new StorageUnavailableError(error);
  }
}

export function fileCollection<T>(name: string): CollectionStore<T> {
  const file = path.join(DATA_DIR, `${name}.json`);
  return {
    all: () => readJson<T[]>(file, []),
    insert: (record) =>
      enqueue(file, async () => {
        const records = await readJson<T[]>(file, []);
        records.push(record);
        await writeJson(file, records);
        return record;
      }),
  };
}

export function fileKeyValue<T>(name: string): KeyValueStore<T> {
  const file = path.join(DATA_DIR, `${name}.json`);
  return {
    get: async (key) => (await readJson<Record<string, T>>(file, {}))[key],
    set: (key, value) =>
      enqueue(file, async () => {
        const map = await readJson<Record<string, T>>(file, {});
        map[key] = value;
        await writeJson(file, map);
      }),
  };
}
