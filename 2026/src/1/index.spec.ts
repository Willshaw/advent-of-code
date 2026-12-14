import { expect, test } from "vitest";
import {
  countNumInSequence,
  getNextPosition,
  getClicks,
} from "../../src/1/safecracker.ts";

const examples = [
  {
    total: 3,
    total_with_passes: 6,
    input: ["L68", "L30", "R48", "L5", "R60", "L55", "L1", "L99", "R14", "L82"],
  },
];

test("calculates correct position", () => {
  expect(getNextPosition(5, "L10")).toStrictEqual({
    value: 95,
    passes: 1,
  });
  expect(getNextPosition(5, "L105")).toStrictEqual({
    value: 0,
    passes: 1,
  });
  expect(getNextPosition(50, "L68")).toStrictEqual({
    value: 82,
    passes: 1,
  });
  expect(getNextPosition(0, "L1")).toStrictEqual({
    value: 99,
    passes: 0,
  });
  expect(getNextPosition(99, "L99")).toStrictEqual({
    value: 0,
    passes: 0,
  });
  expect(getNextPosition(0, "R99")).toStrictEqual({
    value: 99,
    passes: 0,
  });
  expect(getNextPosition(0, "L100")).toStrictEqual({
    value: 0,
    passes: 1,
  });
  expect(getNextPosition(0, "L200")).toStrictEqual({
    value: 0,
    passes: 2,
  });
  expect(getNextPosition(90, "R17")).toStrictEqual({
    value: 7,
    passes: 1,
  });
  expect(getNextPosition(8, "R704")).toStrictEqual({
    value: 12,
    passes: 7,
  });
});

test("get details from dial rotation", () => {
  expect(getClicks("L10")).toStrictEqual({
    effective: 10,
    passes: 0,
  });
  expect(getClicks("R233")).toStrictEqual({
    effective: 33,
    passes: 2,
  });
  expect(getClicks("L4")).toStrictEqual({
    effective: 4,
    passes: 0,
  });
  expect(getClicks("L100")).toStrictEqual({
    effective: 0,
    passes: 1,
  });
  expect(getClicks("R1000")).toStrictEqual({
    effective: 0,
    passes: 10,
  });
});

examples.forEach((example, i) => {
  test(`correct number of zeros (index ${i})`, () => {
    expect(countNumInSequence(example.input)).toBe(example.total);
  });

  test(`correct number of zeros including passes (index ${i})`, () => {
    expect(countNumInSequence(example.input, true)).toBe(
      example.total_with_passes
    );
  });
});
