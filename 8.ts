import { getInputs } from "./helpers";

const inputs = await getInputs();
const mapped = inputs.map((v) => v.split(" ").at(-1));
const seed = mapped[0]!;
const magicNumber = 100_000_000_000_000;
const start = Number(mapped[1]) - 1; // 0 index
const length = Number(mapped[2]);

let current = seed;

for (let i = 0; current.length < start + magicNumber + length; i++) {
  const piece = current.slice(i, 2 * i + 1);
  current += piece.split("").reverse().join("");
}

console.log("pw:", current.slice(start, start + length));
console.log(
  "magic pw:",
  current.slice(start + magicNumber, start + magicNumber + length),
);
