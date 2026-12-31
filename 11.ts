import { getInputs } from "./helpers";

const inputs = await getInputs();

const matcher = /^acc = (?:(-?\d+) - )?acc(?: \+ (-?\d+))?(?: if acc (<|>) (-?\d+))?$/

interface Instruction {
    removeFrom: number | null;
    add: number | null;
    condition: { operator: '<' | '>', value: number } | null;
}

const instructions: Instruction[] = [];

for (const input of inputs) {
    const match = input.match(matcher);
    if (!match) throw new Error(`No match for ${input}`);
    const relevantPart = (match.slice(1, 5))


    instructions.push({
        removeFrom: relevantPart[0] ? Number(relevantPart[0]) : null,
        add: relevantPart[1] ? Number(relevantPart[1]) : null,
        condition: relevantPart[2] ? { operator: relevantPart[2] as '<' | '>', value: Number(relevantPart[3]) } : null
    })
}


function checkCondition(condition: NonNullable<Instruction["condition"]>, value: number) {
    return ((condition.operator === '<' && value < condition.value) || (condition.operator === '>' && value > condition.value))

}

let v = 2026;

for (const instruction of instructions) {

    if (!instruction.condition || checkCondition(instruction.condition, v)) {
        if (instruction.removeFrom !== null) v = instruction.removeFrom - v;
        if (instruction.add !== null) v += instruction.add;
    }

}

console.log("id", v)

const alreadyCheckedNumbers = new Map<number, number[]>();

const results=[];
let counter=0

function reverseSearch(instructions: Instruction[],targetNumber: number,index: number=instructions.length-1): void {
    // if (alreadyCheckedNumbers.get(reversedInstructions.length)?.includes(targetNumber)) {
    //     return [];
    // }
    // if (!alreadyCheckedNumbers.has(reversedInstructions.length)) {
    //     alreadyCheckedNumbers.set(reversedInstructions.length, []);
    // }
    // alreadyCheckedNumbers.get(reversedInstructions.length)?.push(targetNumber);
    if (index<0) {
        // results.push(targetNumber);
        counter++;
      if(counter%10_000_000===0)  console.log("count", counter);
        return;
    }
    const currenInstruction = instructions[index]!;


    let calcResult = targetNumber;
    if (currenInstruction.removeFrom !== null) calcResult = currenInstruction.removeFrom - calcResult;
    if (currenInstruction.add !== null) calcResult -= currenInstruction.add;


    if (!currenInstruction.condition) return reverseSearch(instructions, calcResult, index - 1);

    // if(checkCondition(currenInstruction.condition, calcResult)&&!checkCondition(currenInstruction.condition, targetNumber))
    //     console.log(2);
    // if(!checkCondition(currenInstruction.condition, calcResult)&&checkCondition(currenInstruction.condition, targetNumber))
    //     console.log(0);

    if (checkCondition(currenInstruction.condition, calcResult))
        if( checkCondition(currenInstruction.condition, targetNumber))  reverseSearch(instructions, calcResult, index - 1); else {reverseSearch(instructions, targetNumber ,index - 1);reverseSearch(instructions, calcResult, index - 1)}
    else
        if( checkCondition(currenInstruction.condition, targetNumber)) {}else reverseSearch(instructions, targetNumber, index - 1)
}



 reverseSearch(instructions, 2026);


console.log("possinleStarts", counter);

// highest possible amount would be 2^93
// actual amount is already to big to put in an array so how can i make it unique?