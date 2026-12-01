import { join } from "node:path";

/**
 * Reads a puzzle input file as one string.
 * Line endings are normalized to "\n" and trailing newlines are removed.
 *
 * @param dayDirectory Folder of the day, normally `import.meta.dir`.
 * @param fileName Name of the file in that folder.
 */
export async function readInput(dayDirectory: string, fileName = "input.txt"): Promise<string> {
  const filePath = join(dayDirectory, fileName);
  const file = Bun.file(filePath);
  const fileExists = await file.exists();

  if (!fileExists) {
    throw new Error(`Input file not found: ${filePath}`);
  }

  const content = await file.text();

  // Only newlines are trimmed, since spaces can be meaningful in grid puzzles.
  return content.replaceAll("\r\n", "\n").replace(/\n+$/, "");
}

/** Reads a puzzle input file as a list of lines. An empty file gives an empty list. */
export async function readLines(dayDirectory: string, fileName = "input.txt"): Promise<string[]> {
  const content = await readInput(dayDirectory, fileName);

  if (content === "") {
    return [];
  }

  return content.split("\n");
}
