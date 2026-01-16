import { readFile, writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import { dirname } from 'path';

async function writeJson<T>(file: string, data: T): Promise<void> {
  const dir = dirname(file);
  if (!existsSync(dir)) {
    await mkdir(dir, { recursive: true });
  }
  await writeFile(
    file,
    JSON.stringify(
      data,
      (_, value) => (typeof value === 'bigint' ? value.toString() : value),
      2,
    ),
  );
}

async function readJson<T>(file: string, defaultValue: T): Promise<T> {
  if (!existsSync(file)) return defaultValue;
  const data = await readFile(file, 'utf8');
  return JSON.parse(data);
}

export { readJson, writeJson };