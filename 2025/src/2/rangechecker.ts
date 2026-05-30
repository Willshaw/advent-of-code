const findInvalidIdsInRanges = (input: string, count_match?: number) => {
  const ranges = input.split(",").map((range) => {
    return range.split("-").map((num) => parseInt(num));
  });

  const count_thing = count_match ? `{${count_match - 1}}` : "+";
  const re = new RegExp("\\b(\\S+?)\\1" + count_thing + "\\b");

  // store any ID containing repeated patterns of numbers
  const invalidIds: number[] = [];

  ranges.forEach((range) => {
    for (let i = range[0]; i <= range[1]; i++) {
      const i_string = i.toString();

      if (i_string.match(re)) {
        invalidIds.push(i);
      }
    }
  });

  return invalidIds.reduce((a, b) => a + b, 0);
};

export { findInvalidIdsInRanges };
