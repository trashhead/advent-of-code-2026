import { readLines } from "../common/input.ts";

function sortedMap(lines: string[]): Map<number, number> {
  const map = new Map<number, number>();
  for (const line of lines) {
    const num = parseInt(line, 10);
    if(map.has(num)) {
      map.set(num, map.get(num)! + 1);
    } else {
      map.set(num, 1);
    }
  }
  return new Map(Array.from(map.entries()).sort((a, b) => b[1] - a[1]));
}

function solvePart1(lines: string[]): number {
  const map = sortedMap(lines);
  const entries = Array.from(map.entries());

  //Print three largest values
  console.log(entries.slice(0, 3));

  //Multiply the top three keys
  const topThree = entries.slice(0, 3);
  return topThree.map(([key, _]) => key).reduce((a, b) => a * b, 1);
}

function solvePart2(lines: string[]): number {
  const map = sortedMap(lines);
  const entries = Array.from(map.entries());

  //Print three lowest values
  console.log(entries.slice(-3));

  //Multiply the bottom three keys
  const bottomThree = entries.slice(-3);
  return bottomThree.map(([key, _]) => key).reduce((a, b) => a * b, 1);
}

const lines = await readLines(import.meta.dir);

console.log("Part 1:", solvePart1(lines));
console.log("Part 2:", solvePart2(lines));
