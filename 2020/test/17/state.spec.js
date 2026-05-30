import { expect, test } from '@jest/globals';
import {
    createInactiveRow,
    createInactiveSlice,
    expandState,
    shrinkState,
} from '../../dist/17/state.js';

const expand_shrink_states_examples = [
    {
        initial: [[[true]]],
        predicted: [
            createInactiveSlice(3),
            [
                createInactiveRow(3),
                [false,true,false],
                createInactiveRow(3),
            ],
            createInactiveSlice(3),
        ],
    },
    {
        initial: [
            [
                [true,true],
                [true,true],
            ],
            [
                [true,true],
                [true,true],
            ],
        ],
        predicted: [
            createInactiveSlice(4),
            [
                createInactiveRow(4),
                [false,true,true,false],
                [false,true,true,false],
                createInactiveRow(4),
            ],
            [
                createInactiveRow(4),
                [false,true,true,false],
                [false,true,true,false],
                createInactiveRow(4),
            ],
            createInactiveSlice(4),
        ],
    },
];

expand_shrink_states_examples.forEach((example, i) => {
        test(`it can expand and collapse state (index ${i})`, () => {
            const initial_state = example.initial;
            const expanded_state = expandState(initial_state);
            expect(expanded_state).toEqual(example.predicted);
            expect(shrinkState(expanded_state)).toEqual(initial_state);
        });
});
