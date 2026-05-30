import { expect, test } from "vitest";
import { findJoltageSum, findMaxJolt } from "../../src/3/battery.ts";

const examples = [
  {
    total_joltage_2: 357,
    total_joltage_12: 3121910778619,
    input: [
      "987654321111111",
      "811111111111119",
      "234234234234278",
      "818181911112111",
    ],
  },
];

test(`it gets the max jolt`, () => {
  expect(findMaxJolt([9, 8, 7, 6, 5, 4, 3, 2, 1, 1, 1, 1, 1, 1, 1], 2)).toBe(
    98
  );
  expect(findMaxJolt([8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 9], 2)).toBe(
    89
  );
  expect(findMaxJolt([2, 3, 4, 2, 3, 4, 2, 3, 4, 2, 3, 4, 2, 7, 8], 2)).toBe(
    78
  );
  expect(findMaxJolt([8, 1, 8, 1, 8, 1, 9, 1, 1, 1, 1, 2, 1, 1, 1], 2)).toBe(
    92
  );
});

examples.forEach((example, i) => {
  test(`get sum of joltages made of 2 digits (index ${i})`, () => {
    expect(findJoltageSum(example.input, 2)).toBe(example.total_joltage_2);
  });
  test(`get sum of joltages made of 12 digits (index ${i})`, () => {
    expect(findJoltageSum(example.input, 12)).toBe(example.total_joltage_12);
  });
});
