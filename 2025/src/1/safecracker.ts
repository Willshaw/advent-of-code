// import { DigitMap } from "./interfaces";
// import { countOccourancesInArray } from "../utils";

const max_number = 99;
const upper_limit = max_number + 1;
const start_position = 50;
const target = 0;

const getClicks = (rotation: string) => {
  const clicks = parseInt(rotation.replace(/[^0-9]/g, ""));
  const effective = clicks % upper_limit;
  const passes = Math.floor(clicks / 100);

  return {
    effective,
    passes,
  };
};

const getNextPosition = (current_position: number, rotation: string) => {
  const is_left = rotation.match(/^l/i) ? true : false;

  const clicks = getClicks(rotation);
  let passes = clicks.passes;

  let position =
    current_position + (is_left ? 0 - clicks.effective : clicks.effective);

  if (position < 0) {
    position = upper_limit + position;
    if (current_position !== 0) {
      passes += 1;
    }
  }

  if (position > max_number) {
    position = position - upper_limit;
    if (position !== 0) {
      passes += 1;
    }
  }
  return {
    value: position,
    passes,
  };
};

const countNumInSequence = (
  rotations: string[],
  include_passes: boolean = false
) => {
  const outcome = rotations.reduce(
    (prev, current) => {
      const new_position = getNextPosition(prev.position, current);

      let target_count = prev.target_count;

      if (include_passes) {
        target_count += new_position.passes;
      }

      if (new_position.value === target) {
        target_count += 1;
      }

      return {
        position: new_position.value,
        target_count: target_count,
      };
    },
    {
      position: start_position,
      target_count: 0,
    }
  );

  return outcome.target_count;
};

export { getNextPosition, getClicks, countNumInSequence };
