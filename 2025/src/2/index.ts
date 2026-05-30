/**
 * https://adventofcode.com/2025/day/2
 *
 *
 */

import { splitFileOnNewLine } from "../utils.ts";
import { findInvalidIdsInRanges } from "./rangechecker.ts";

export const run = () => {
  const data: string[] = splitFileOnNewLine(import.meta.dirname + "/input.txt");

  const sum1 = findInvalidIdsInRanges(data[0], 2);
  const sum2 = findInvalidIdsInRanges(data[0]);

  console.log("part 1: sum of invalid ids", sum1);
  console.log("part 2: sum of invalid ids", sum2);
};
