import { getInputs } from "./helpers";

const inputs = await getInputs();

let total = 0;

for (let i = 0; i < inputs.length; i++) {
  const formula = findFormula(inputs[i]!);
  total += formula.length;
}

console.log("Total length of formulas:", total);

console.log(
  "Formula lenght of one fucked up barcode",
  findFormula(inputs.join("")).length,
);

function findFormula(code: string): string {
  const neededPositions = new Map<string, number[]>();
  for (let j = 0; j < code.length; j++) {
    const color = code[j]!;
    if (color === "?") continue;
    if (!neededPositions.has(color)) {
      neededPositions.set(color, []);
    }
    neededPositions.get(color)!.push(j);
  }

  for (
    let length = Math.max(neededPositions.size, 1);
    length <= code.length;
    length++
  ) {
    const requiredIndices = new Map(
      neededPositions
        .entries()
        .map(([color, positions]) => [
          color,
          [...new Set(positions.map((p) => p % length))],
        ]),
    );

    const allRequiredIndices = requiredIndices.values().toArray().flat();

    const uniqueRequiredIndices = new Set(allRequiredIndices);

    if (uniqueRequiredIndices.size !== allRequiredIndices.length) {
      continue;
    }

    const formula = new Array(length).fill(
      requiredIndices.keys().next().value ?? "r",
    );

    for (const [color, positions] of requiredIndices.entries()) {
      for (const pos of positions) {
        formula[pos] = color;
      }
    }

    return formula.join("");
  }
  throw new Error("No valid formula found");
}
