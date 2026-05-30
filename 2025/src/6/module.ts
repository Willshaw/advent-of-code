import { rotateArray } from "../utils.ts";

const findSumTotal = (input: string) => {
  const lines: string[][] = input
    .split(/\r?\n/)
    .map((line => line.trim().split(/ +/)));

  const rotated = rotateArray(lines);

  return rotated.reduce((sum, row) => {
    return sum + calculateRow(row); 
  }, 0);
}

const findSumSillyTotal = (input: string) => {
  const lines: string[][] = input.split(/\r?\n/).map((line) => line.split(""));

  let buffer: number[] = [];
  const sums = [];

  for(let c = lines[0].length - 1; c >= 0; c--) {
    const nums = [];
    for(let r = 0; r < lines.length; r++) {
      const char = lines[r][c];
      if(char.match(/[0-9]/)) {
        nums.push(char);
      }
      if(char.match(/[\+\*]/)) {
        buffer.push(parseInt(nums.join("")));
        sums.push(
          buffer.reduce((sum, num, i) => {
            if(i === 0) {
              return num;
            }
            if(char === "+") {
              return sum + num;
            }
            return sum * num;
          }, 0)
        );
        buffer = [];
      } else if (r === lines.length - 1 && nums.length) {
        buffer.push(parseInt(nums.join("")));
      }
    }    
  }

  return sums.reduce((a, c) => a + c, 0);
}

const calculateRow = (row: string[]) => {
  const op = row[0];
  const nums = row.slice(1);
  const sum = nums.reduce((sum, num, i) => {
    if(i === 0) {
      return sum;
    }
    if(op === "+") {
      return sum + parseInt(num);
    }
    if(op === "*") {
      return sum * parseInt(num);
    }
    return sum;
  }, parseInt(nums[0]));

  return sum;
}

export { findSumTotal, findSumSillyTotal, calculateRow }
