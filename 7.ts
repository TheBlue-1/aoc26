import { getInputs } from "./helpers";

const inputs = await getInputs();

const map = new Map<string, (() => [number, number] | undefined)[][]>();

const posRegex = /^([^ ]+) is at (\d+),(\d+)$/;
const relRegex = /^([^ ]+) is ((?:\+|-)\d+),((?:\+|-)\d+) from ([^ ]+)$/;
const betRegex = /^([^ ]+) is between ([^ ]+) and ([^ ]+)$/;
const betweens: [string, string, string][] = [];
const rels: [string, string, string][] = [];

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
  throw "invalid input";
}

function add(
  key: string,
  priority: number,
  fn: () => [number, number] | undefined,
) {
  if (!map.has(key)) map.set(key, []);
  const ress = map.get(key)!;
  if (!ress[priority]) ress[priority] = [];
  ress[priority].push(fn);
}

const crss = new Set();
const currentlyResolving: string[] = [];
const results = new Map<string, [number, number] | undefined>();
const crsKnown = new Set();
function normalResolve(key: string) {
  if (results.has(key)) return results.get(key);
  if (currentlyResolving.includes(key)) return undefined;
  currentlyResolving.push(key);
  const crs = currentlyResolving.join(".");
  if (crsKnown.has(crs)) {
    currentlyResolving.pop();
    return undefined;
  }
  if (crss.has(crs)) console.log("dcrs", crs);
  crss.add(crs);

  for (const resolver of map.get(key)?.flat() ?? []) {
    const res = resolver();
    if (res) {
      currentlyResolving.pop();
      results.set(key, res);
      return res;
    }
  }
  currentlyResolving.pop();
  crsKnown.add(crs);
  return undefined;
}

function createPosResolver(res: RegExpMatchArray) {
  add(res[1]!, 0, () => [Number(res[2]), Number(res[3])]);
}
function createRelResolver(res: RegExpMatchArray) {
  rels.push([res[1]!, res[2] + "," + res[3], res[4]!]);
  add(res[1]!, 1, () => {
    const anchor = resolve(res[4]!);
    if (!anchor) return undefined;
    return [anchor[0] + Number(res[2]), anchor[1] + Number(res[3])];
  });
  add(res[4]!, 1, () => {
    const anchor = resolve(res[1]!);
    if (!anchor) return undefined;
    return [anchor[0] - Number(res[2]), anchor[1] - Number(res[3])];
  });
}
function createBetResolver(res: RegExpMatchArray) {
  betweens.push([res[2]!, res[1]!, res[3]!]);
  add(res[1]!, 2, () => {
    const p1 = resolve(res[2]!);
    const p2 = resolve(res[3]!);
    if (!p1 || !p2) return undefined;
    const x = (p2[0] - p1[0]) / 2 + p1[0];
    const y = (p2[1] - p1[1]) / 2 + p1[1];
    return [x, y];
  });
  add(res[2]!, 2, () => {
    const p1 = resolve(res[1]!);
    const p2 = resolve(res[3]!);
    if (!p1 || !p2) return undefined;
    const x = p1[0] - p2[0] + p1[0];
    const y = p1[1] - p2[1] + p1[1];
    return [x, y];
  });
  add(res[3]!, 2, () => {
    const p1 = resolve(res[1]!);
    const p2 = resolve(res[2]!);
    if (!p1 || !p2) return undefined;
    const x = p1[0] - p2[0] + p1[0];
    const y = p1[1] - p2[1] + p1[1];
    return [x, y];
  });
}

function resolve(key: string) {
  return easyResolve(key);
}

let isResolving = false;
function easyResolve(key: string) {
  if (results.has(key)) return results.get(key);
  if (isResolving) return undefined;
  isResolving = true;

  for (const resolver of map.get(key)?.flat() ?? []) {
    const res = resolver();
    if (res) {
      results.set(key, res);
      isResolving = false;
      return res;
    }
  }
  isResolving = false;
  return undefined;
}

let eq: [string, string][] = [];
let creations: [string, string, string, string][] = [];
for (let i = 0; i < betweens.length; i++) {
  const current = betweens[i]!;
  for (let j = i + 1; j < betweens.length; j++) {
    const match = betweens[j]!;

    if (
      (match[0] == current[0] && match[2] === current[2]) ||
      (match[2] == current[0] && match[0] === current[2])
    ) {
      eq.push([match[1], current[1]]);
    }
    if (match[0] == current[0] && match[1] === current[1]) {
      eq.push([match[2], current[2]]);
    }
    if (match[2] == current[2] && match[1] === current[1]) {
      eq.push([match[0], current[0]]);
    }
    if (match[2] == current[0] && match[1] === current[1]) {
      eq.push([match[0], current[2]]);
    }
    if (match[0] == current[2] && match[1] === current[1]) {
      eq.push([match[2], current[0]]);
    }

    if (match[0] === current[1] && current[0] === match[1])
      creations.push([current[2], current[1], match[1], match[2]]);
    if (match[2] === current[1] && current[2] === match[1])
      creations.push([current[0], current[1], match[1], match[0]]);
    if (match[0] === current[1] && current[2] === match[1])
      creations.push([current[0], current[1], match[1], match[2]]);
    if (match[2] === current[1] && current[0] === match[1])
      creations.push([current[2], current[1], match[1], match[0]]);

    if (match[0] === current[1] && current[0] === match[2]) console.log("dds");
    if (match[0] === current[1] && current[2] === match[2]) console.log("dds");
    if (match[0] === current[0] && current[1] === match[2]) console.log("dds");
    if (match[0] === current[2] && current[1] === match[2]) console.log("dds");

    if (current[0] === match[1] && match[0] === current[2]) console.log("dds");
    if (current[0] === match[1] && match[2] === current[2]) console.log("dds");
    if (current[0] === match[0] && match[1] === current[2]) console.log("dds");
    if (current[0] === match[2] && match[1] === current[2]) console.log("dds");
  }
}

for (let i = 0; i < rels.length; i++) {
  const current = rels[i]!;

  for (let j = i + 1; j < rels.length; j++) {
    const match = rels[j]!;
    if (current[1] === match[1] && current[2] === match[2]) {
      eq.push([current[0], match[0]]);
    }
  }
}

console.log("crl", creations.length);
console.log("eql", eq.length);

for (const eqp of eq) {
  add(eqp[0], 1, () => resolve(eqp[1]));
  add(eqp[1], 1, () => resolve(eqp[0]));
}

for (const cr of creations) {
  add(cr[1]!, 2, () => {
    const p1 = resolve(cr[0]!);
    const p2 = resolve(cr[3]!);
    if (!p1 || !p2) return undefined;
    const x = (p2[0] - p1[0]) / 3 + p1[0];
    const y = (p2[1] - p1[1]) / 3 + p1[1];
    return [x, y];
  });
  add(cr[2]!, 2, () => {
    const p1 = resolve(cr[3]!);
    const p2 = resolve(cr[0]!);
    if (!p1 || !p2) return undefined;
    const x = (p2[0] - p1[0]) / 3 + p1[0];
    const y = (p2[1] - p1[1]) / 3 + p1[1];
    return [x, y];
  });
}

const keys = new Set(map.keys());
let lastKeysLength = keys.size;

do {
  console.log(lastKeysLength, keys.size);
  lastKeysLength = keys.size;
  for (const key of keys) {
    const res = easyResolve(key);
    if (res) keys.delete(key);
  }
} while (keys.size != lastKeysLength);
console.log(keys.size);

console.log("Shovel coords", resolve("SHOVEL"));
console.log("X coords", resolve("X"));

// maybe chain betweens a - b - c - d (abc,bcd) with only a and d or a -- b -- c - d - e with a and e (abc,cde)
//                  a - b - c
//                      b - c - d
//                          c - d - e

// could calculate relatives to see if they result in 0,0 somewhere to find more eqs

// X is between A and B
// D is between A and C
// E is between B and C
// B is +2,-1 from D
// A is -1,+2 from E
// C is at 0,0

// x 1,1
// A 0,2
// B 2,0
