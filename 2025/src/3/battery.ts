// const findJoltageSum = (input: string[], parts: number) => {
//   const sum = input.reduce((acc, curr) => {
//     const jolts = curr.split("").map((jolt) => parseInt(jolt));

//     let jolt_1 = 0;
//     let jolt_2 = 0;

//     for (let i = 0; i < jolts.length; i++) {
//       const jolt = jolts[i];
//       if (jolt > jolt_1 && i != jolts.length - 1) {
//         jolt_1 = jolt;
//         jolt_2 = 0;
//         continue;
//       }
//       if (jolt > jolt_2) {
//         jolt_2 = jolt;
//       }
//     }

//     // return acc;
//     const max_jolt = jolt_1 + "" + jolt_2;
//     return acc + parseInt(max_jolt);
//   }, 0);

//   return sum;
// };

const findMaxJolt = (jolts: number[], digit_count: number) => {
  let digits = [];

  let max_index = -1;
  for (let d = 0; d < digit_count; d++) {
    let max = 0;
    for (let j = max_index + 1; j < jolts.length; j++) {
      // console.log(`digit: ${d}, ${j}, jolt: ${jolts[j]}`);
      if (j === jolts.length - (digit_count - d - 1)) {
        // console.log("no");
        break;
      }
      if (jolts[j] > max) {
        max = jolts[j];
        max_index = j;
        // console.log("maxxed", j, jolts[j], max_index);
      }
    }
    digits.push(max);
    // console.log(digits);
    // console.log("-----------------");
  }

  return parseInt(digits.join(""));
};

const findJoltageSum = (input: string[], digit_count: number) => {
  const sum = input.reduce((acc, curr) => {
    const jolts = curr.split("").map((jolt) => parseInt(jolt));
    const max_jolt = findMaxJolt(jolts, digit_count);
    return acc + max_jolt;
  }, 0);

  return sum;
};

export { findJoltageSum, findMaxJolt };
