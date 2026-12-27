import { getInputs } from "./helpers";

const colors = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

const input = (await getInputs())[0];
if (typeof input !== "string") throw new Error("Invalid input");
const colorList = input.split("");

console.log("Travelled:", travelTime(colorList));
console.log("Maximum travel possible:", maxTravelTime(colorList));

function travelTime(colorList: string[]) {
  let travelled = 0;
  let current = 0;

  for (const color of colorList) {
    const value = colors[color as keyof typeof colors];
    travelled += value - current;
    if (value <= current) travelled += 6;
    current = value;
  }
  return travelled;
}

function maxTravelTime(colorList: string[]) {
  const length = colorList.length;
  const items = new Set(colorList);
  const dupes = length - items.size;

  let travelled = 0;
  let current = 0;

  const sortedColors = [...items]
    .map((c) => colors[c as keyof typeof colors])
    .sort((a, b) => b - a);

  if (sortedColors.at(-1) === 0) sortedColors.pop();
  sortedColors.unshift(0);

  for (const color of sortedColors) {
    travelled += color - current;
    if (color <= current) travelled += 6;
    current = color;
  }

  return travelled + dupes * 6;
}
