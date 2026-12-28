import { mkdir, readFile, rename, writeFile } from "fs/promises";
import path from "path";

const DATA_DIR = path.resolve(process.cwd(), "data");

function resolveSafeDataPath(filename: string): string {
  if (!/^[a-z0-9_-]+\.json$/i.test(filename)) {
    throw new Error("Invalid storage filename");
  }
  const target = path.resolve(DATA_DIR, filename);
  if (!target.startsWith(`${DATA_DIR}${path.sep}`)) {
    throw new Error("Path traversal blocked");
  }
  return target;
}

export async function readJsonFile<T>(filename: string, fallback: T): Promise<T> {
  const filePath = resolveSafeDataPath(filename);
  try {
    const raw = await readFile(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function writeJsonFile<T>(filename: string, data: T): Promise<void> {
  const filePath = resolveSafeDataPath(filename);
  await mkdir(DATA_DIR, { recursive: true });
  const tmpPath = `${filePath}.${Date.now()}.tmp`;
  await writeFile(tmpPath, JSON.stringify(data, null, 2), "utf8");
  await rename(tmpPath, filePath);
}
