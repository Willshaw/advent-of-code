import { DigitMap } from "./interfaces";

// check a message passes against a list of rules
const digit_word_map: DigitMap = {
  one: "1",
  two: "2",
  three: "3",
  four: "4",
  five: "5",
  six: "6",
  seven: "7",
  eight: "8",
  nine: "9",
};
const digit_word_regex = Object.keys(digit_word_map)
  .map((i) => `(${i})`)
  .join("|");
console.log(digit_word_regex);

const calibrationFromLine = (line: string, include_words: boolean) => {
  let fixed_line = line;
  // replace the first and last words with their digit equivalent
  if (include_words) {
    // replace first and last occournace of any word
    const re_first = new RegExp(digit_word_regex, "g");
    const matches = line.match(re_first);
    if (matches) {
      fixed_line = fixed_line.replace(matches[0], digit_word_map[matches[0]]);
      if (matches.length > 1) {
        console.log("\ndid that work?");
        console.log(line);
        console.log(matches.at(-1));

        fixed_line = fixed_line.replace(
          new RegExp(`${matches.at(-1)}([0-9]*$)`),
          digit_word_map[matches.at(-1)] + "$1"
        );

        console.log(fixed_line);
      }
    }
  }

  // strip any non numbers
  const num_only = fixed_line.replace(/[^0-9]/g, "");

  return parseInt(num_only.at(0) + "" + num_only.at(-1));
};

// take a list of messages, returning only clean ones
const calibrationSum = (input: string[], include_words = false) => {
  const sum = input.reduce((prev: number, curr: string) => {
    return prev + calibrationFromLine(curr, include_words);
  }, 0);

  return sum;
};

export { calibrationFromLine, calibrationSum };
