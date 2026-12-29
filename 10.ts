import { getInputs } from "./helpers";

const inputs = await getInputs(true);

type fields = "." | "#" | "S";
const grids: fields[][][] = [];

let gridIndex = 0;
grids[0] = [];
for (const line of inputs) {
  if (line.length === 0) {
    gridIndex++;
    grids[gridIndex] = [];
    continue;
  }
  const gridLine: fields[] = [];
  for (const char of line) {
    gridLine.push(char === "@" ? "." : (char as fields));
  }
  grids[gridIndex]?.push(gridLine);
}
