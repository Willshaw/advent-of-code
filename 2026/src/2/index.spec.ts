import { expect, test } from "vitest";
import {
  distanceTravelled,
} from "./core.ts";

const input = 'roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv';
const examples = [
  {
      map: 'obbvb',
      steps: 16,
  },
  {
    map: 'roygbv',
    steps: 11,
  },
  {
    map: 'vbgyor',
    steps: 30,
  },
  {
    map: 'vvvvvv',
    steps: 35,
  },
];

// test("a thing", () => {
//   expect(1).toStrictEqual(2);
// });

examples.forEach((example, i) => {
  test(`test loop (index ${i})`, () => {
    const e = examples[i];
    expect(distanceTravelled(e.map)).toBe(e.steps);
    // expect(getSumOfCommonParts(-3,e.input)).toBe(e.target_2);
  });
});
