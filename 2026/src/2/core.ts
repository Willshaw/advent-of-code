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

const maxPossibleDistance = (map: string) => {
  const char_count: PatternIndex = pattern.split('').reduce((a, c) => {
    const new_index: PatternIndex = deepCopy( a );
    new_index[c] = 0;
    return new_index;
  }, {});

  map.split('').forEach((c) => char_count[c]++);

  let prev_index = 0;

  const sorted_end = Object.keys(char_count)
    .slice(1)
    .sort((a, b) => {
      return pattern_index[b] - pattern_index[a];
    });

  return [Object.keys(char_count)[0]]
    .concat(sorted_end)
    .reduce((a,c) => {
      const c_index = pattern_index[c];
      const count = char_count[c];
      let increase = 0;
      if(count !== 0) {
        const diff = c_index - prev_index;
        const step = diff < 0 ? pattern.length + diff : diff === 0 ? pattern.length : diff;
        increase = step + ((count - 1) * pattern.length);
        prev_index = c_index;
      }
      
      return a + increase;
    }, 0);
}

export { distanceTravelled, maxPossibleDistance };
