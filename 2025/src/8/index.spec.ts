import { expect, test } from "vitest";
import { part1, part2 } from "./module.ts";

const examples = [
  {
    answer_pt_1: 40,
    answer_pt_2: 25272,
    input: `162,817,812
57,618,57
906,360,560
592,479,940
352,342,300
466,668,158
542,29,236
431,825,988
739,650,466
52,470,668
216,146,977
819,987,18
117,168,530
805,96,715
346,949,466
970,615,88
941,993,340
862,61,35
984,92,344
425,690,689`,
  },
];

examples.forEach((example, i) => {
  test(`get sum of biggest 3 networks (index ${i})`, () => {
    expect(part1(example.input, 10, 3)).toBe(example.answer_pt_1);
  });
  test(`get v1.x * v2.x of last pair (index ${i})`, () => {
    expect(part2(example.input, 10)).toBe(example.answer_pt_2);
  });
});
