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
