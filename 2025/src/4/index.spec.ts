import { expect, test } from "vitest";
import { removeRolls } from "./module.ts";

const examples = [
  {
    total_pt_1: 13,
    total_pt_2: 43,
    input: [
      "..@@.@@@@.",
      "@@@.@.@.@@",
      "@@@@@.@.@@",
      "@.@@@@..@.",
      "@@.@@@@.@@",
      ".@@@@@@@.@",
      ".@.@.@.@@@",
      "@.@@@.@@@@",
      ".@@@@@@@@.",
      "@.@.@@@.@.",
    ],
  },
];

// test(`it gets the max jolt`, () => {
//   expect(findMaxJolt([9, 8, 7, 6, 5, 4, 3, 2, 1, 1, 1, 1, 1, 1, 1], 2)).toBe(
//     98
//   );
// });

examples.forEach((example, i) => {
  const map = example.input.map((row) => row.split(""));
  test(`get sum of joltages made of 2 digits (index ${i})`, () => {
    expect(removeRolls(map).removed).toBe(example.total_pt_1);
  });
  test(`remove rolls recursively (index ${i})`, () => {
    expect(removeRolls(map, true).removed).toBe(example.total_pt_2);
  });
});
