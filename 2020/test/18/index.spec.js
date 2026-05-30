import { expect, test } from '@jest/globals';
import { solve, reduce } from '../../dist/18/maths.js';

const examples = [
    {
        problem: '1 + 2',
        answer: 3,
    },
    {
        problem: '2 * 3',
        answer: 6,
    },
    {
        problem: '1 + 2 * 3 + 4 * 5 + 6',
        answer: 71,
    },
    {
        problem: '1 + (2 * 3) + (4 * (5 + 6))',
        answer: 51,
    },
];

test(`can reduce a simple string`, () => {
    expect(reduce('(2 * 3)')).toBe(6); 1
    expect(reduce('(1 + 4 * 3)')).toBe(15);
});

// examples.forEach((example, i) => {
//     test(`solves the maths problem correctly (index ${i})`, () => {
//         const answer = solve(example.problem);
//         expect(answer).toBe(example.answer);
//     });
// });
