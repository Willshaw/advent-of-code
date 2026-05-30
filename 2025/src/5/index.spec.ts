import { expect, test } from "vitest";
import { findFreshIngredients, findFreshRanges } from "./module.ts";

const examples = [
  {
    answer_pt_1: 3,
    answer_pt_2: 14,
    input: [
      ["3-5", "10-14", "16-20", "12-18"],
      ["1", "5", "8", "11", "17", "32"],
    ],
  },
];

examples.forEach((example, i) => {
  test(`what? (index ${i})`, () => {
    expect(findFreshIngredients(example.input)).toBe(example.answer_pt_1);
  });
  test(`remove rolls recursively (index ${i})`, () => {
    expect(findFreshRanges(example.input)).toBe(example.answer_pt_2);
  });
});
