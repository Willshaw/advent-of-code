const parseDB = (db: string[][]) => {
  const ranges = db[0]
    .map((range) => range.split("-"))
    .map((range) => [parseInt(range[0]), parseInt(range[1])]);
  const ingredients = db[1].map((id) => parseInt(id));
  return {
    ranges,
    ingredients,
  };
};

const findFreshIngredients = (db: string[][]) => {
  const { ranges, ingredients } = parseDB(db);

  const countFresh = ingredients.reduce((prev, id) => {
    const countValidRanges = ranges.filter((range) => {
      return id >= range[0] && id <= range[1];
    });

    return prev + (countValidRanges.length > 0 ? 1 : 0);
  }, 0);

  return countFresh;
};

const findFreshRanges = (db: string[][]) => {
  const { ranges } = parseDB(db);

  // merge overlapping ranges, e.g. 3-5 and 4-6 should become 3-6
  const sortedRanges = [...ranges].sort((a, b) => a[0] - b[0]);
  // console.log("sorted", sortedRanges);

  let mergedRanges: number[][] = [];
  for (let r = 0; r < sortedRanges.length; r++) {
    let idxHead = mergedRanges.length - 1;
    const nextRange = sortedRanges[r];
    // always add first range
    if (r === 0) {
      mergedRanges.push(nextRange);
      continue;
    }

    const headRange = mergedRanges[idxHead];

    // the next range starts after the head finishes
    if (headRange[1] < nextRange[0]) {
      mergedRanges.push(nextRange);
      continue;
    }

    // the next range starts before the head finishes
    // if it's not fully contained, expand the head
    // if fully contained, skip
    if (headRange[1] < nextRange[1]) {
      mergedRanges[idxHead][1] = nextRange[1];
      continue;
    }
  }

  // then loop over ranges and calculate range[1] - range[0] and add that to count
  return mergedRanges.reduce((prev, range) => {
    return prev + (range[1] - range[0] + 1);
  }, 0);
};

export { findFreshIngredients, findFreshRanges };
