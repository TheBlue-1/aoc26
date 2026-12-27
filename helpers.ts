import readline from "node:readline/promises";

export function getInputs() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log("Enter inputs (press Enter on an empty line to finish):");
  rl.prompt();

  const input: string[] = [];

  return new Promise<string[]>((resolve) => {
    rl.on("line", function (cmd) {
      if (cmd === "") {
        resolve(input);
        rl.close();
        return;
      }
      input.push(cmd);
    });
  });
}
