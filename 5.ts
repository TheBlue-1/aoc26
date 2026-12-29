import { allCombinationsOfLength, getInputs } from "./helpers";

// thanks aoc for switching seperator...
const inputs = (await getInputs())[0]!.split(" ");
const operators: ((value: number) => number)[] = [];

for (const input of [...new Set(inputs)]) {
  const withoutBrackets = input.slice(1, -1);

  switch (withoutBrackets[0]) {
    case "*":
      operators.push(generateMultiplier(Number(withoutBrackets.slice(1))));
      break;
    case "/":
      operators.push(generateDivider(Number(withoutBrackets.slice(1))));
      break;
    case "o":
      operators.push(octal);
      break;
    case "b":
      operators.push(backspace);
      break;
    default:
      if (withoutBrackets.includes("-")) {
        const [num, otherNum] = withoutBrackets.split("->");
        operators.push(generateSwitch(Number(num), Number(otherNum)));
        break;
      }
      operators.push(generateWriter(Number(withoutBrackets)));
      break;
  }
}

const possibleEntries = allCombinationsOfLength(operators, 3, true);

const results = new Set<number>();

for (const entry of possibleEntries) {
  let value = 0;
  for (const operator of entry) {
    value = operator(value);
  }
  results.add(value);
}

const sum = [...results].reduce((acc, val) => acc + val, 0);
console.log("Sum of all possible results after 3 ops:", sum);

const part2Results = new Set<number>();

function allOperatorsFrom(num: number) {
  if (num >= 10000) return;
  if (part2Results.has(num)) return;
  part2Results.add(num);

  for (const operator of operators) {
    allOperatorsFrom(operator(num));
  }
}

allOperatorsFrom(0);

const part2Sum = [...part2Results].reduce((acc, val) => acc + val, 0);
console.log("Sum of all possible results with 4 diggis:", part2Sum);

function generateWriter(num: number) {
  const f = (value: number) => {
    return Number("" + value + num);
  };
  Object.defineProperty(f, "name", {
    value: `write(${num})`,
    writable: false,
  });
  return f;
}

function generateMultiplier(num: number) {
  const f = (value: number) => {
    return value * num;
  };
  Object.defineProperty(f, "name", {
    value: `multiply(${num})`,
    writable: false,
  });
  return f;
}

function generateDivider(num: number) {
  const f = (value: number) => {
    return Math.floor(value / num);
  };
  Object.defineProperty(f, "name", {
    value: `divide(${num})`,
    writable: false,
  });
  return f;
}

function generateSwitch(num: number, otherNum: number) {
  const f = (value: number) => {
    return Number(("" + value).replaceAll("" + num, "" + otherNum));
  };
  Object.defineProperty(f, "name", {
    value: `switch(${num}->${otherNum})`,
    writable: false,
  });
  return f;
}

function octal(value: number) {
  return Number(value.toString(8));
}

function backspace(value: number) {
  return Number(("" + value).slice(0, -1));
}

// [oct] [7] [0->5] [*7] [/3] [1->9] [*6] [bksp] [1]
