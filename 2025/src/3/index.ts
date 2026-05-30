/**
 * https://adventofcode.com/2025/day/3
 *
 * PART ONE
 *
 * Batteries are each labeled with their joltage rating, a value from 1 to 9.
 * You make a note of their joltage ratings (your puzzle input). For example:
 *
 * 987654321111111
 * 811111111111119
 * 234234234234278
 * 818181911112111
 *
 * The batteries are arranged into banks;
 * Within each bank, you need to turn on exactly two batteries
 * the joltage that the bank produces is equal to the number formed by the digits on the batteries you've turned on
 * e.g. batteries 2 and 4 would produce 24 jolts
 *
 * In 987654321111111, you can make the largest joltage possible, 98, by turning on the first two batteries.
 * In 811111111111119, you can make the largest joltage possible by turning on the batteries labeled 8 and 9, producing 89 jolts.
 * In 234234234234278, you can make 78 by turning on the last two batteries (marked 7 and 8).
 * In 818181911112111, the largest joltage you can produce is 92.
 *
 * The total output joltage is the sum of the maximum joltage from each bank
 * so the total output joltage is 98 + 89 + 78 + 92 = 357.
 *
 * PART TWO
 *
 * You need to make the largest joltage by turning on exactly twelve batteries within each bank.
 *
 * now there will be 12 digits in each bank's joltage output instead of two.
 *
 * Now, the joltages are much larger:
 *
 * In 987654321111111, the largest joltage can be found by turning on everything except some 1s at the end to produce 987654321111.
 * In the digit sequence 811111111111119, the largest joltage can be found by turning on everything except some 1s, producing 811111111119.
 * In 234234234234278, the largest joltage can be found by turning on everything except a 2 battery, a 3 battery, and another 2 battery near the start to produce 434234234278.
 * In 818181911112111, the joltage 888911112111 is produced by turning on everything except some 1s near the front.
 *
 * The total output joltage is now much larger: 987654321111 + 811111111119 + 434234234278 + 888911112111 = 3121910778619.
 *
 */

import { splitFileOnNewLine } from "../utils.ts";
import { findJoltageSum } from "./battery.ts";

export const run = () => {
  const data: string[] = splitFileOnNewLine(import.meta.dirname + "/input.txt");

  const sum1 = findJoltageSum(data, 2);
  const sum2 = findJoltageSum(data, 12);

  console.log("part 1: total output joltage for 2", sum1);
  console.log("part 2: total output joltage for 12", sum2);
};
