import { expect, test } from "vitest";
import {
  getSumOfCommonParts,
} from "./core.ts";

const examples = [
  {
    target: 186276,
    input: ['57','57','55','57','76','78','57','45','43','78','43','76','43','78','57','45','57','76','43','43','76'],
  },
];

// test("a thing", () => {
//   expect(1).toStrictEqual(2);
// });

examples.forEach((example, i) => {
  test(`test loop (index ${i})`, () => {
    const e = examples[i];
    expect(getSumOfCommonParts(3,e.input)).toBe(e.target);
  });
});
