import { expect, test } from "vitest";
import {
  distanceTravelled,
  maxPossibleDistance,
} from "./core.ts";

const examples_1 = [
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

const examples_2 = [
    {
      map: 'rybryb',
      total: 32,
    },
    {
      map: 'vrvbvg',
      total: 33,
    },
    {
      map: 'groovyyoyo',
      total: 55,
    },
    {
      map: 'roygbvroygbvroygbv',
      total: 103,
    },
];

// examples_1.forEach((example, i) => {
//   test(`test loop (index ${i})`, () => {
//     const e = examples_1[i];
//     expect(distanceTravelled(e.map)).toBe(e.steps);
//   });
// });

examples_2.forEach((example, i) => {
  test(`test loop (index ${i})`, () => {
    const e = examples_2[i];
    expect(maxPossibleDistance(e.map)).toBe(e.total);
  });
});
