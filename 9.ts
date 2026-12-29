import { getInputs } from "./helpers";

const inputs = await getInputs();

class Field {
  constructor(public char: string) {}

  isEmpty() {
    return this.char === ".";
  }
  isLeftOpen(withEmpty = true) {
    return (
      !["F", "|", "L", "#"].includes(this.char) &&
      (withEmpty || !this.isEmpty())
    );
  }
  isRighttOpen(withEmpty = true) {
    return (
      !["7", "|", "J", "#"].includes(this.char) &&
      (withEmpty || !this.isEmpty())
    );
  }
  isTopOpen(withEmpty = true) {
    return (
      !["F", "-", "7", "#"].includes(this.char) &&
      (withEmpty || !this.isEmpty())
    );
  }
  isBottomOpen(withEmpty = true) {
    return (
      !["L", "-", "J", "#"].includes(this.char) &&
      (withEmpty || !this.isEmpty())
    );
  }
}

const grid: Field[][] = [];

for (const line of inputs) {
  const gridLine: Field[] = [];
  grid.push(gridLine);
  for (const char of line) {
    gridLine.push(new Field(char));
  }
}

const fillMapClosed = {
  bottomleft: "L",
  bottomright: "J",
  bottomtop: "-",
  leftright: "|",
  lefttop: "F",
  righttop: "7",
};

const fillMapOpen = {
  bottomleft: "7",
  bottomright: "F",
  bottomtop: "|",
  leftright: "-",
  lefttop: "J",
  righttop: "L",
};

function finishGrid() {
  let didChange = false;

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid.length; j++) {
      const field = grid[i]?.[j];
      if (!field?.isEmpty()) continue;

      const closedSides: string[] = [];

      if (!grid[i + 1]?.[j]?.isTopOpen()) closedSides.push("bottom");
      if (!grid[i]?.[j - 1]?.isRighttOpen()) closedSides.push("left");
      if (!grid[i]?.[j + 1]?.isLeftOpen()) closedSides.push("right");
      if (!grid[i - 1]?.[j]?.isBottomOpen()) closedSides.push("top");

      if (closedSides.length === 2) {
        // less than 2 i dont know what to put, more than 2 i cant put anything
        const char =
          fillMapClosed[
            closedSides.sort().join("") as keyof typeof fillMapClosed
          ];
        field.char = char;
        didChange = true;
        continue;
      }

      const openSides: string[] = [];

      if (grid[i + 1]?.[j]?.isTopOpen(false)) openSides.push("bottom");
      if (grid[i]?.[j - 1]?.isRighttOpen(false)) openSides.push("left");
      if (grid[i]?.[j + 1]?.isLeftOpen(false)) openSides.push("right");
      if (grid[i - 1]?.[j]?.isBottomOpen(false)) openSides.push("top");

      if (openSides.length === 2) {
        // less than 2 i dont know what to put, more than 2 i cant put anything
        const char =
          fillMapOpen[openSides.sort().join("") as keyof typeof fillMapOpen];
        field.char = char;
        didChange = true;
      }
    }
  }
  return didChange;
}

while (finishGrid()) {}

for (const line of grid) {
  let linePrint = "";
  for (const field of line) {
    linePrint += field.char;
  }
  console.log(linePrint);
}

const fieldCost = {
  "|": 2,
  "-": 3,
  F: 5,
  "7": 7,
  L: 11,
  J: 13,
};

let cost = 0;
for (let i = 0; i < grid.length; i++) {
  for (let j = 0; j < grid.length; j++) {
    const field = grid[i]?.[j];
    const baseCost = fieldCost[field?.char as keyof typeof fieldCost];
    if (!baseCost) continue;
    cost += baseCost * (1 + i + j * 1000);
  }
}

console.log("repair cost", cost);
