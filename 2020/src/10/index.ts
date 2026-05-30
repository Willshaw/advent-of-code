import { findJoltageDiffs } from './joltageAdapaters.js';
import { parseNumbers } from '../utils';

const run_10 = () => {
    // read joltage adapter list
    const joltages = parseNumbers('../input/10.txt');

    const joltage_diffs = findJoltageDiffs(joltages);

    const multiple = joltage_diffs[1] * joltage_diffs[3];

    console.log('number of joltage adapters', joltages.length);
    console.log(joltage_diffs, multiple);
}

export {
    run_10,
}
