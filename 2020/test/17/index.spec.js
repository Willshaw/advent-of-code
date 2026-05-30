import { expect, test } from '@jest/globals';
import {
    getActiveCubesAfterXCycles,
} from '../../dist/17/state.js';

const examples = [
    {
        data: [
            [
                [false, true, false],
                [false, false, true],
                [true, true, true],
            ]
        ],
        result: 11,
        cycles: 1,
    },
    // {
    //     data: [
        // [
        //     [
        //         [false, true, false],
        //         [false, false, true],
        //         [true, true, true],
        //     ]
        // ],
    //     ],
    //     result: 112,
    //     cycles: 6,
    // }
];

examples.forEach((example, i) => {
    test(`finds active cubes after X cycles (index ${i})`, () => {
        const count_active = getActiveCubesAfterXCycles(example.data, example.cycles);
        expect(count_active).toBe(example.result);
    });
});
