import { getInputs } from "./helpers";

const inputs = await getInputs(true);

type fields = "." | "#" | "S";
const grids: fields[][][] = [];
const robots: [number,number][][]=[]

let gridIndex = 0;
grids[0] = [];
robots[0]=[]
for (const line of inputs) {
  if (line.length === 0) {
    gridIndex++;
    grids[gridIndex] = [];
    robots[gridIndex] = [];

    continue;
  }
  const gridLine: fields[] = [];
  for (const char of line) {
    if (char === "@") {
      robots[gridIndex]!.push([ grids[gridIndex]!.length,gridLine.length,]);
    }
    gridLine.push(char === "@" ? "." : (char as fields));
  }
  grids[gridIndex]!.push(gridLine);
}

function solveGrid(grid: fields[][]): number {
const solvedRobots=robots[gridIndex]!.map((robot) => solveRobot(grid, robot));

// todo decide which robot gets which destination

}

function solveRobot(
  grid: fields[][],
  start: [number, number],
): { dest: [number, number]; time: number }[] {

  const paths:{ dest: [number, number]; time: number }[] = [];

  //todo walk

  return paths;
}

const res = grids.map((g) => solveGrid(g)).reduce((acc, val) => acc * val, 1);
console.log(
  "the result of multiplying amounts which totally makes sense is",
  res,
);
