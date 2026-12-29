import { getInputs } from "./helpers";

const inputs = await getInputs();

const matcher=/^acc = (?:(-?\d+) - )?acc(?: \+ (-?\d+))?(?: if acc (<|>) (-?\d+))?$/

interface Instruction {
    removeFrom: number | null;
    add: number | null;
    condition: { operator: '<' | '>', value: number } | null;
}

const instructions: Instruction[] = [];

for (const input of inputs) {
    const match = input.match(matcher);
    if (!match) throw new Error(`No match for ${input}`);
const relevantPart=(match.slice(1,5))


instructions.push({
    removeFrom: relevantPart[0] ? Number(relevantPart[0]) : null,
    add: relevantPart[1] ? Number(relevantPart[1]) : null,
    condition: relevantPart[2] ? { operator: relevantPart[2] as '<' | '>', value: Number(relevantPart[3]) } : null
})
}


let v=2026;

for(const instruction of instructions){

    if(!instruction.condition || (instruction.condition.operator === '<' && v < instruction.condition.value) || (instruction.condition.operator === '>' && v > instruction.condition.value)) {
       if(instruction.removeFrom !== null) v = instruction.removeFrom-v;
       if(instruction.add !== null) v += instruction.add;
    }

}

console.log("id",v)



