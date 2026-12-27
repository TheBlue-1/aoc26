import { getInputs } from "./helpers";

const inputs = await getInputs();

const map = new Map<number, number[]>();

for (const input of inputs) {
  const [part1, part2] = input!.split("-");

  const left = Number(part1);
  const right = part2!.split(",").map(Number);

  add(left, right);
  for (const r of right) {
    add(r, [left]);
  }
}

// part 1

const borderPieces = map.entries().filter(([_, v]) => v.length < 4);

const notCenter = new Set(borderPieces.map(([k]) => k));

function moveOneLayer(lastLayer: Set<number>) {
  const nextLayer = new Set<number>();

  for (const v of lastLayer) {
    const newLayerPiece = map.get(v)?.filter((p) => !notCenter.has(p));
    if (newLayerPiece?.length === 0) continue;
    if (newLayerPiece?.length !== 1) throw "unexpected input";
    nextLayer.add(newLayerPiece[0] as number);
    notCenter.add(newLayerPiece[0] as number);
  }
  return nextLayer;
}

let currentLayer = new Set(notCenter);

while (currentLayer.size > 1) {
  currentLayer = moveOneLayer(currentLayer);
}

console.log("center:", currentLayer);

function add(key: number, values: number[]) {
  let val = map.get(key);

  if (!val) {
    val = [];
    map.set(key, val);
  }

  val.push(...values);
}

// part 2

const square: number[][] = [];
const coordinates = new Map<number, [number, number]>();

const firstCorner = map.entries().find(([_, v]) => v.length === 2);

coordinates.set(firstCorner![0], [0, 0]);
square[0] = [];
square[0][0] = firstCorner![0];

let lastKey: number = firstCorner![0];
let nextKey: number = firstCorner?.[1][0]!;
let piece: number[] = map.get(nextKey)!;

for (let j = 1; piece!.length > 2; j++) {
  square[0][j] = nextKey;
  coordinates.set(nextKey, [0, j]);
  nextKey = piece?.find((v) => map.get(v)!.length < 4 && v !== lastKey)!;
  lastKey = square[0][j]!;
  piece = map.get(nextKey!)!;
}

lastKey = firstCorner![0];
nextKey = firstCorner?.[1][1]!;
piece = map.get(nextKey!)!;

for (let i = 1; piece!.length > 2; i++) {
  square[i] = [];
  square[i]![0] = nextKey;
  coordinates.set(nextKey, [i, 0]);
  nextKey = piece?.find((v) => map.get(v)!.length < 4 && v !== lastKey)!;
  lastKey = square[i]![0]!;
  piece = map.get(nextKey!)!;
}

function sharedWithout(list1: number[], list2: number[], without: number[]) {
  return list1.filter((v) => list2.includes(v) && !without.includes(v));
}

function sw(list1: number[], list2: number[], without: number) {
  return sharedWithout(list1, list2, [without])[0]!;
}

for (let i = 1; i < square.length; i++) {
  for (let j = 1; j < square.length; j++) {
    const n1 = map.get(square[i - 1]![j]!)!;
    const n2 = map.get(square[i]![j - 1]!)!;
    const nd = square[i - 1]![j - 1]!;
    nextKey = sw(n1, n2, nd);
    square[i]![j] = nextKey;
    coordinates.set(nextKey, [i, j]);
  }
}

// square is mapped now

const orientationHelp = {
  1: [47, 30],
  2: [29, 59],
  3: [56, 35],
} as const;

const currentCoordinates = {
  1: coordinates.get(1)!,
  2: coordinates.get(2)!,
  3: coordinates.get(3)!,
};

const expectedXDiff = orientationHelp[1][0] - orientationHelp[2][0];
const expectedYDiff = orientationHelp[1][1] - orientationHelp[2][1];

const currentXDiff = currentCoordinates[1][0] - currentCoordinates[2][0];
const currentYDiff = currentCoordinates[1][1] - currentCoordinates[2][1];

type FixOptions =
  | "turncw"
  | "turnccw"
  | "turntwice"
  | "fine"
  | "mirrorX"
  | "mirrorY";

let recFix: FixOptions = "fine";

if (currentXDiff === expectedXDiff) {
  // stay fine
} else if (currentXDiff === -expectedXDiff) {
  recFix = "turntwice";
} else if (currentXDiff === expectedYDiff) {
  recFix = "turnccw";
} else if (currentXDiff === -expectedYDiff) {
  recFix = "turncw";
} else {
  throw "unexpected orientation state";
}

if (currentYDiff === expectedYDiff) {
  if (recFix === "turntwice") {
    recFix = "mirrorX";
  } else if (recFix !== "fine") throw "unexpected orientation state";
} else if (currentYDiff === -expectedYDiff) {
  if (recFix === "fine") {
    recFix = "mirrorY";
  } else if (recFix !== "turntwice") throw "unexpected orientation state";
} else {
  throw "unexpected orientation state";
}

function applyRecFix(
  [x, y]: [number, number],
  recFix: FixOptions,
): [number, number] {
  switch (recFix) {
    case "fine":
      return [x, y];
    case "mirrorX":
      return [square.length - x, y];
    case "mirrorY":
      return [x, square.length - y];
    case "turncw":
      return [-y, x];
    case "turntwice":
      return [-x, -y];
    case "turnccw":
      return [y, -x];
  }
}

const fixed1 = applyRecFix(currentCoordinates[1], recFix);

const posFixX = orientationHelp[1][0] - fixed1[0];
const posFixY = orientationHelp[1][1] - fixed1[1];

console.log("recommended orientation fix", recFix);
console.log("recommended movement", posFixX, posFixY);

const current2026Pos = coordinates.get(2026)!;
const oriented2026Pos = applyRecFix(current2026Pos, recFix);

console.log(
  "position of 2026 after fix",
  oriented2026Pos[0] + posFixX,
  oriented2026Pos[1] + posFixY,
);
