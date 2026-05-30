import { expect, test } from "vitest";
import { findInvalidIdsInRanges } from "../../src/2/rangechecker.ts";

const examples = [
  {
    total_twice: 1227775554,
    total_n: 4174379265,
    input:
      "11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124",
  },
];

examples.forEach((example, i) => {
  test(`get sum of invalid ids [2] (index ${i})`, () => {
    expect(findInvalidIdsInRanges(example.input, 2)).toBe(example.total_twice);
  });

  test(`get sum of invalid ids [n] (index ${i})`, () => {
    expect(findInvalidIdsInRanges(example.input)).toBe(example.total_n);
  });
});
