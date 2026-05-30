import { expect, test } from '@jest/globals';
import {
  calibrationFromLine,
  calibrationSum,
} from "../../dist/1/calibration.js";

const examples = [
  {
    include_words: false,
    input: ["1abc2", "pqr3stu8vwx", "a1b2c3d4e5f", "treb7uchet"],
    sum: 142,
  },
  {
    include_words: true,
    input: [
      "two1nine",
      "eightwothree",
      "abcone2threexyz",
      "xtwone3four",
      "4nineeightseven2",
      "zoneight234",
      "7pqrstsixteen",
    ],
    sum: 281,
  },
];

test(`correct values found from line (digits only)`, () => {
  const example = examples[0].input;
  expect(calibrationFromLine(example[0])).toBe(12);
  expect(calibrationFromLine(example[1])).toBe(38);
  expect(calibrationFromLine(example[2])).toBe(15);
  expect(calibrationFromLine(example[3])).toBe(77);
});

test(`correct values found from line (words to digits)`, () => {
  const example = examples[1].input;
  expect(calibrationFromLine(example[0], true)).toBe(29);
  expect(calibrationFromLine(example[1], true)).toBe(29);
  expect(calibrationFromLine(example[6], true)).toBe(76);
});

examples.forEach((example, i) => {
  test(`correct sum from input (index ${i})`, () => {
    const example = examples[i];
    expect(calibrationSum(example.input, example.include_words)).toBe(
      example.sum
    );
  });
});
