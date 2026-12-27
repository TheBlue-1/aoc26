import { getInputs } from "./helpers";

const inputs = await getInputs();

const map = new Map<string, number>();
for (const input of inputs) {
  const count = map.get(input) ?? 0;
  map.set(input, count + 1);
}

const sorted = map
  .entries()
  .toArray()
  .sort((a, b) => b[1] - a[1]);

const top3 = sorted.slice(0, 3).map(([key]) => key);
console.log("Top 3 inputs: " + top3.join(", "));
console.log(
  "Product",
  top3.reduce((acc, key) => acc * Number(key), 1),
);

const bot3 = sorted.slice(-3).map(([key]) => key);
console.log("Bottom 3 inputs: " + bot3.join(", "));
console.log(
  "Product",
  bot3.reduce((acc, key) => acc * Number(key), 1),
);
