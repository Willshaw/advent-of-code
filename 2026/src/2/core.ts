import type { PatternIndex } from "./interfaces.ts";
import { deepCopy } from "../utils.ts";

const pattern = 'roygbv';

const pattern_index: PatternIndex = pattern.split('').reduce((a, c, i) => {
  const new_index: PatternIndex = deepCopy( a );
  new_index[c] = i;
  return new_index;
}, {});

const distanceTravelled = (map: string) => {
  let steps = map.split('');

  let prev_index = 0;
  let distance = steps.reduce((a, c) => {
    const diff = pattern_index[c] - prev_index;
    const step = diff < 0 ? pattern.length + diff : diff === 0 ? pattern.length : diff;
    prev_index = pattern_index[c];
    return a + step;
  }, 0);

  return distance;
}

export { distanceTravelled };
