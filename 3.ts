import { getInputs } from "./helpers";

const TREE = "#";
const inputs = await getInputs();

let total = 0;
let hackyTotal = 0;

for (let i = 0; i < inputs.length; i++) {
  // expecting i always get an actual rectangle
  for (let j = 0; j < inputs[0]!.length; j++) {
    total += checkForSquaresFrom(i, j);
    hackyTotal += checkForHackySquaresFrom(i, j);
  }
}

console.log("Total squares:", total);
console.log("Hacky squares:", hackyTotal);

function checkForSquaresFrom(i: number, j: number) {
  if (inputs[i]![j] !== TREE) return 0;

  let count = 0;

  for (let k = 1; k + j < inputs[0]!.length && k + i < inputs.length; k++) {
    if (inputs[i]![k + j] !== TREE) continue;
    if (inputs[i + k]![j] !== TREE) continue;
    if (inputs[i + k]![j + k] !== TREE) continue;
    count++;
  }
  return count;
}

function checkForHackySquaresFrom(i: number, j: number) {
  if (inputs[i]![j] !== TREE) return 0;

  let count = 0;

  for (let k = 1; k + j < inputs[0]!.length && k + i < inputs.length; k++) {
    for (let l = 0; l <= j && l + k + i < inputs.length; l++) {
      if (inputs[i + l]![k + j] !== TREE) continue;
      if (inputs[i + k]![j - l] !== TREE) continue;
      if (inputs[i + k + l]![j + k - l] !== TREE) continue;
      count++;
    }
  }
  return count;
}
