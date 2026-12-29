import { getInputs } from "./helpers";

const inputs = await getInputs();
const mapped = inputs.map((v) => v.split(" ").at(-1));
const seed = mapped[0]!;
const magicNumber = 100_000_000_000_000;
const start = Number(mapped[1]) - 1; // 0 index
const length = Number(mapped[2]);

function reverseSumtorial(num: number) {
  let c = 0,
    i = 0;
  for (; c <= num; i++) {
    c += i;
  }

  return [i, c] as const;
}

let prepared = seed;

for (let i = 0; i < 10; i++) {
  const piece = prepared.slice(i, 2 * i + 1);
  prepared += piece.split("").reverse().join("");
}

function askForPart(position: number, l = length): string {
  console.log("ask", position, l);

  if (prepared.length > position + l)
    return prepared.slice(position, position + l);

  const normalizedPosition = position - seed.length;
  const [positionDepth, sectionEnd] = reverseSumtorial(normalizedPosition);
  const sectionStart = sectionEnd - positionDepth;
  const padding = normalizedPosition - sectionStart;

  const lengthAvailable = sectionEnd - normalizedPosition;
  let rest = "";
  if (l > lengthAvailable) {
    console.log("c1", lengthAvailable);
    rest = askForPart(position + lengthAvailable, l - lengthAvailable);
  }

  console.log("c2", positionDepth, padding);
  const neededPart = askForPart(
    positionDepth * 2 - padding - l,
    Math.min(l, lengthAvailable),
  );
  const value = [...neededPart].reverse().join("");
  return value + rest;
}

console.log("pw:", askForPart(start));
// console.log("magic pw:", askForPart(start + magicNumber));
// dfkhtpfbdhtpvkpf
// dhtpfkhtpfbdhtpv
