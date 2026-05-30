import { expect, test } from '@jest/globals';
import { findMultiple } from '../../dist/1/expenseReport.js';

const input = [
    721,
    979,
    366,
    299,
    675,
    1456,
];

test('correctly finds 2 numbers that add to 2020', () => {
    const res = findMultiple(input, 2020, 2);
    expect(res.parts[0] + res.parts[1]).toBe(2020);
    expect(res.result).toBe(514579);
});
