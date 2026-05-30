import { expect, test } from "vitest";
import { findSumTotal, findSumSillyTotal, calculateRow } from "./module.ts";

const examples = [
  {
    answer_pt_1: 4277556,
    answer_pt_2: 3263827,
    input: `123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   +  `,
  },
];

test(`calculates row properly`, () => {
  expect(calculateRow(["+", "1", "2"])).toBe(3);
  expect(calculateRow(["*", "3", "2"])).toBe(6);
})

examples.forEach((example, i) => {
  test(`calc total of cols (index ${i})`, () => {
    expect(findSumTotal(example.input)).toBe(example.answer_pt_1);
  });

  test(`calc total of silly cols (index ${i})`, () => {
      expect(findSumSillyTotal(example.input)).toBe(example.answer_pt_2);
  });
});
