/**
 * https://adventofcode.com/2025/day/5
 *
 * --- PART ONE ---
 *
 *
 * --- PART TWO ---
 *
 *
 */

import { readFile } from "../utils.ts";
import { part1, part2 } from "./module.ts";

export const run = () => {
  const input: string = readFile(import.meta.dirname + "/input.txt");

  const invalid = [[8], []];
  const answers = [
    // part1(input, 1000, 3),
    0,
    part2(input, 1000),
  ];

  for (let a = 0; a < answers.length; a++) {
    if (invalid[a].indexOf(answers[a]) === -1) {
      console.log(`PART ${a + 1}: ${answers[a]}`);
    } else {
      console.error(`PART ${a + 1}: DONE GONE WRONG [${answers[a]}]`);
    }
  }
};
