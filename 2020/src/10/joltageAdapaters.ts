import { DiffCounts, SplitJoltage } from './interfaces';
import { orderNumberArray } from '../utils';

const findJoltageDiffs = (joltages: number[], diffs: number[] = [1, 2, 3], device_joltage_boost: number = 3) => {
    // we must have numbers!
    if (joltages.length === 0) {
        throw '!! No joltages loaded !!';
    }

    // prepare diff counts return array
    const joltages_diff_counts: DiffCounts = {};
    diffs.forEach((diff) => {
        joltages_diff_counts[diff] = 0;
    });

    // get the max allowed diff
    const max_diff = orderNumberArray(diffs)[diffs.length - 1];

    // order sample set
    const ordered_joltages = orderNumberArray(joltages);

    // get the devices joltage rating (max adapter rating + arbitary value)
    if (device_joltage_boost > 0) {
        const device_joltage = ordered_joltages[ordered_joltages.length - 1] + device_joltage_boost;
        ordered_joltages.push(device_joltage);
    }

    let current_joltage = 0;
    ordered_joltages.forEach((joltage) => {
        if (joltage > current_joltage + max_diff) {
            throw 'Joltage is too big!'
        }
        joltages_diff_counts[joltage - current_joltage] += 1;
        current_joltage = joltage;
    });

    return joltages_diff_counts;
}

const findAdapterCombinations = (joltages: number[], diffs: number[] = [1, 2, 3], device_joltage_boost: number = 3) => {
    const ordered_joltages = orderNumberArray(joltages);
    if (device_joltage_boost > 0) {
        const device_joltage = ordered_joltages[ordered_joltages.length - 1] + device_joltage_boost;
        ordered_joltages.push(device_joltage);
    }

    const max_diff = orderNumberArray(diffs)[diffs.length - 1];

    // reduce the joltages down, finding out the combination of adapters from one to the next
    const combinations = ordered_joltages.reduce(
        (total, joltage, i) => {
            // get the number of possible joltage jumps
            const later_joltages = ordered_joltages.slice(i + 1);
            const possibles = later_joltages.filter((j) => {
                // console.log('>>> filtering', j, joltage, max_diff);
                return j - joltage <= max_diff
            }).length;
            if (possibles === 1) {
                return total;
            }

            console.log(`
                total combos so far: ${total}:
                for ${joltage}j there are ${possibles} possible paths
            `);
            return total * possibles;
        },
        1
    )

    return combinations;
}

export {
    findJoltageDiffs,
    findAdapterCombinations,
}
