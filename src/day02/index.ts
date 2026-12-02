import { readLines } from "../common/input.ts";

const chars = "roygbvroygbv";

function getDistance(instruction: string, currentChar: string): number {
  const currentIndex = chars.indexOf(currentChar);
  const nextIndex = chars.indexOf(instruction, currentIndex + 1);
  return nextIndex - currentIndex;
}



function solvePart1(lines: string[]): number {
  let program = lines[0]!;
  let currentChar = 'r';
  let totalDistance = 0;
  for (let i = 0; i < program.length; i++) {
    const instruction = program[i];
    const distance = getDistance(instruction!, currentChar);

    totalDistance += distance;
    currentChar = instruction!;
  }
  return totalDistance;
}

function getFurthestTravel(program: string[], currentChar: string): string[] {
  //for (let i = 6; i < chars.length; i++) {
  let indexChars = chars.lastIndexOf(currentChar);
  let furthestChar = currentChar;
  for (let i = 0; i < 6; i++) {
    if (program.includes(furthestChar)) {
      //Splice the array to get the new array not containing the first occurrence of furthestChar, inplace
      const index = program.indexOf(furthestChar);
      return program.splice(index, 1);
    }
    indexChars = chars.lastIndexOf(furthestChar);
    furthestChar = chars[indexChars - 1]!;
  }
  //}
}

function solvePart2(lines: string[]): number {
  let shortProgram = [...lines[0]!];
  let longProgram = "";
  let currentChar = 'r';

  while(shortProgram.length > 0) {
    const newInstruction = getFurthestTravel(shortProgram, currentChar)
    longProgram += newInstruction;
    currentChar = newInstruction[0]!;
  }
  console.log("Long program:", longProgram);
  return solvePart1([longProgram]);
}
  let lines = await readLines(import.meta.dir);

  console.log("Part 1:", solvePart1(lines));
  lines = await readLines(import.meta.dir, "input.txt");
  console.log("Part 2:", solvePart2(lines));
