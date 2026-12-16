import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Everything in src/assets/projects/<slug>/ goes into that project's press kit zip.
const IMAGE = /\.(png|jpe?g|webp|gif|avif)$/i;

export function pressFiles(slug: string) {
  const dir = join(process.cwd(), 'src', 'assets', 'projects', slug);
  return readdirSync(dir)
    .filter((name) => IMAGE.test(name))
    .sort()
    .map((name) => {
      const path = join(dir, name);
      return { name, path, size: statSync(path).size };
    });
}

export function readPressFiles(slug: string) {
  return pressFiles(slug).map((f) => ({ name: `${slug}/${f.name}`, data: readFileSync(f.path) }));
}

/** Size of a file in public/, e.g. a trailer. */
export function publicFileSize(path: string): number | undefined {
  try {
    return statSync(join(process.cwd(), 'public', path)).size;
  } catch {
    return undefined;
  }
}

export function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
