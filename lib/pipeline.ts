// The instruction sequence and register values from the Vivado simulation.
export const program = [
  "add $3,$1,$2",
  "sub $4,$9,$3",
  "or $5,$3,$9",
  "xor $6,$3,$9",
  "and $7,$3,$9",
] as const;

export const stages = ["Fetch", "Decode", "Execute", "Memory", "Write back"] as const;

export const lastCycle = program.length + stages.length - 1;

/** Index of the instruction in a stage during a cycle (1-based), or null if empty. */
export function occupant(cycle: number, stage: number): number | null {
  const i = cycle - 1 - stage;
  return i >= 0 && i < program.length ? i : null;
}

type Note = { text: string; forwardFrom?: 3 | 4 };

export const notes: Record<number, Note> = {
  1: { text: "add enters the pipeline. It will put a new value in $3, and every instruction after it needs that value." },
  2: { text: "add reads $1 and $2 while sub is fetched behind it." },
  3: { text: "The ALU works out add's result, B00000BB. It isn't in the register file yet." },
  4: {
    text: "sub needs $3 now, but the register file still holds the old value, 20000022. The forwarding unit sends B00000BB from Memory straight to the ALU.",
    forwardFrom: 3,
  },
  5: {
    text: "or needs $3 too. add has moved on to Write back, so the value is forwarded from there. This is the cycle highlighted in my simulation.",
    forwardFrom: 4,
  },
  6: { text: "$3 is now stored, so xor read the right value from the register file. No forwarding needed." },
  7: { text: "and executes the same way. or is storing its result." },
  8: { text: "The pipeline drains. xor stores 30000033 in $6." },
  9: { text: "and stores 80000088 in $7. Five instructions finished in nine cycles, with no stalls." },
};
