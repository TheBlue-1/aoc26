import { getInputs } from "./helpers";

const inputs = await getInputs();

const map = new Map<string, () => [number, number]>();

const posRegex = /^([^ ]+) is at (\d+),(\d+)$/;
const relRegex = /^([^ ]+) is ((?:\+|-)\d+),((?:\+|-)\d+) from ([^ ]+)$/;
const betRegex = /^([^ ]+) is between ([^ ]+) and ([^ ]+)$/;

for (const input of inputs) {
  const posMatch = input.match(posRegex);
  if (posMatch) {
    createPosResolver(posMatch);
    continue;
  }
  const relMatch = input.match(relRegex);
  if (relMatch) {
    createRelResolver(relMatch);
    continue;
  }
  const betMatch = input.match(betRegex);
  if (betMatch) {
    createBetResolver(betMatch);
    continue;
  }
  console.log(input);
  throw "invalid input";
}

function createPosResolver(res: RegExpMatchArray) {
  if (map.has(res[1]!)) console.log("dupe", res[1]);
  map.set(res[1]!, () => [Number(res[2]), Number(res[3])]);
}
function createRelResolver(res: RegExpMatchArray) {
  if (map.has(res[1]!)) console.log("dupe", res[1]);
  map.set(res[1]!, () => {
    const anchor = map.get(res[4]!)!();
    return [anchor[0] + Number(res[2]), anchor[1] + Number(res[3])];
  });
}
function createBetResolver(res: RegExpMatchArray) {
  if (map.has(res[1]!)) console.log("dupe", res[1]);
  map.set(res[1]!, () => {
    const p1 = map.get(res[2]!)!();
    const p2 = map.get(res[3]!)!();
    const x = (p2[0] - p1[0]) / 2 + p1[0];
    const y = (p2[1] - p1[1]) / 2 + p1[1];
    return [x, y];
  });
}

console.log("Shovel coords", map.get("SHOVEL")!());
console.log("X coords", map.get("X")!());
