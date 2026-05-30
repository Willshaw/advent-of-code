/**
 * https://adventofcode.com/2025/day/4
 *
 * PART ONE
 * The rolls of paper (@) are arranged on a large grid; 
 * 
 * 
..@@.@@@@.
@@@.@.@.@@
@@@@@.@.@@
@.@@@@..@.
@@.@@@@.@@
.@@@@@@@.@
.@.@.@.@@@
@.@@@.@@@@
.@@@@@@@@.
@.@.@@@.@.
 * 
 * The forklifts can only access a roll of paper if there are
 * fewer than four rolls of paper in the eight adjacent positions.
 * 
 * If you can figure out which rolls of paper the forklifts can access, they'll spend less time looking and more time breaking
 * down the wall to the cafeteria.
 * 
 * In this example, there are 13 rolls of paper that can be accessed by a forklift (marked with x):
 * 
..xx.xx@x.
x@@.@.@.@@
@@@@@.x.@@
@.@@@@..@.
x@.@@@@.@x
.@@@@@@@.@
.@.@.@.@@@
x.@@@.@@@@
.@@@@@@@@.
x.x.@@@.x.
 *
 * Consider your complete diagram of the paper roll locations. How many rolls of paper can be accessed by a forklift?
 *
 * Now, the Elves just need help accessing as much of the paper as they can.
 * Once a roll of paper can be accessed by a forklift, it can be removed.
 * How many total rolls of paper could the Elves remove if they keep repeating this process?
 * 
 * In the above example, a total of 43 rolls of paper can be removed if we keep reapplying the same logic
 * after removing valid rolls
 *
 */

import { splitFileOnNewLine } from "../utils.ts";
import { removeRolls } from "./module.ts";

export const run = () => {
  const data: string[][] = splitFileOnNewLine(
    import.meta.dirname + "/input.txt"
  ).map((row) => row.split(""));

  console.log("RUNNING DAY 4");

  const sum1 = removeRolls(data).removed;
  const sum2 = removeRolls(data, true).removed;

  console.log("part 1: total rolls that can be removed in one step", sum1);
  console.log("part 2: total rolls removed", sum2);
};
