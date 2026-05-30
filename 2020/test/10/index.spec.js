import { expect, test } from '@jest/globals';
import { findJoltageDiffs, findAdapterCombinations } from '../../dist/10/joltageAdapaters.js';

const samples = [
    {
        adapters: [1, 4],
        combinations: 1,
        multiple: 2, // (0-1 diff of 1, 1-4 and 4+3 (device) diff of 3, 1d1 and 2d3 = 1*2)
    },
    {
        adapters: [
            16,
            10,
            15,
            5,
            1,
            11,
            7,
            19,
            6,
            12,
            4
        ],
        combinations: 8,
        multiple: 35,
    },
    {
        adapters: [
            28,
            33,
            18,
            42,
            31,
            14,
            46,
            20,
            48,
            47,
            24,
            23,
            49,
            45,
            19,
            38,
            39,
            11,
            1,
            32,
            25,
            35,
            8,
            17,
            7,
            9,
            4,
            2,
            34,
            10,
            3
        ],
        combinations: 19208,
        multiple: 220,
    },
]

samples.forEach((sample, i) => {
    test(`finds joltage diffs and multiplier (index ${i})`, () => {
        const diff_counts = findJoltageDiffs(sample.adapters);
        expect(diff_counts[1] * diff_counts[3]).toBe(sample.multiple);
    });

    test(`finds possible adapter combos (index ${i})`, () => {
        const count_combinations = findAdapterCombinations(sample.adapters);
        expect(count_combinations).toBe(sample.combinations);
    });
});
