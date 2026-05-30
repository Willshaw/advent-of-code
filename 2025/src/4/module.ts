import { get2dNeighbors, countOccourancesInArray } from "../utils.ts";

const removeRolls = (
  map: string[][],
  recursive = false,
  runningTotal = 0
): { map: string[][]; removed: number } => {
  const rollsToRemove = [];
  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[y].length; x++) {
      if (map[y][x] !== "@") {
        continue;
      }
      const n = get2dNeighbors({ y, x }, map);
      const countRolls = countOccourancesInArray("@", n);
      if (countRolls < 4) {
        rollsToRemove.push({ x, y });
      }
    }
  }

  const updatedMap = [...map.map((sub) => [...sub])];

  rollsToRemove.forEach((coord) => {
    updatedMap[coord.y][coord.x] = ".";
  });

  if (recursive && rollsToRemove.length > 0) {
    return removeRolls(updatedMap, true, runningTotal + rollsToRemove.length);
  }

  return {
    map: updatedMap,
    removed: runningTotal + rollsToRemove.length,
  };
};

export { removeRolls };
