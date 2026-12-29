import readline from "node:readline/promises";

export function getInputs(doubleNewLineToFinish = false) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log("Enter inputs (press Enter on an empty line to finish):");
  rl.prompt();

  const input: string[] = [];

  let lastLine = "";

  return new Promise<string[]>((resolve) => {
    rl.on("line", function (cmd) {
      if (cmd === "" && (lastLine === "" || !doubleNewLineToFinish)) {
        resolve(input);
        rl.close();
        return;
      }
      lastLine = cmd;
      input.push(cmd);
    });
  });
}

export function allCombinationsOfLength<T>(
  values: T[],
  length: number,
  includeSmaller = false,
): T[][] {
  if (length === 0) return [];
  const result: T[][] = [];

  const before = allCombinationsOfLength(values, length - 1);

  for (const value of values) {
    if (length === 1) {
      result.push([value]);
      continue;
    }
    for (const b of before) {
      result.push([value, ...b]);
    }
  }
  if (includeSmaller) {
    result.push(...allCombinationsOfLength(values, length - 1, true));
  }

  return result;
}
