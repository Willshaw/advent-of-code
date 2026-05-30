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
import { findSumSillyTotal, findSumTotal } from "./module.ts";

export const run = () => {
  const input: string = readFile(
    import.meta.dirname + "/input.txt"
  );

  const invalid = [[], [
    62547895,
  ]];
  const answers = [
    findSumTotal(input),
    findSumSillyTotal(input),
  ];

  for (let a = 0; a < answers.length; a++) {
    if (invalid[a].indexOf(answers[a]) === -1) {
      console.log(`PART ${a + 1}: ${answers[a]}`);
    } else {
      console.error(`PART ${a + 1}: DONE GONE WRONG [${answers[a]}]`);
    }
  }
};
