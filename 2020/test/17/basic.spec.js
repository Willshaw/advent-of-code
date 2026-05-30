import { expect, test } from '@jest/globals';
import {
    createInactiveRow,
    createInactiveSlice,
    countActiveCubesInRow,
    countActiveCubesInGrid,
    countActiveCubesInSlice,
} from '../../dist/17/state.js';

test(`it can create an inactive row`,() => {
    const row = createInactiveRow(3);
    expect(row).toEqual([false,false,false]);
});

test(`it can create an inactive slice`,() => {
    const row = createInactiveSlice(3);
    expect(row).toEqual(
        [
            [false,false,false],
            [false,false,false],
            [false,false,false],
        ]
    );
});

test(`it can count active cubes in row`, () => {
    const count_row = countActiveCubesInRow([true,false,true,true,false]);
    expect(count_row).toBe(3);
});

test(`it can count active cubes in slice`, () => {
    const count_slice = countActiveCubesInSlice(
        [
            [true,false],
            [true,false],
        ],
    );
    expect(count_slice).toBe(2);
});

test(`it can count active cubes in grid`, () => {
    const count_grid = countActiveCubesInGrid(
        [
            [
                [true,false],
                [true,false],
            ],
            [
                [false,true]
            ],
            [
                [true],
                [false],
                [true]
            ]
        ],
    );
    expect(count_grid).toBe(5);
});
