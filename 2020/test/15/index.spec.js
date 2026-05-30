import { expect, test } from '@jest/globals';
import { getNthNumber } from '../../dist/15/memoryGame.js';

const samples = [
    {
        "input": [1, 3, 2],
        "count": 2020,
        "answer": 1
    },
    {
        "input": [2, 1, 3],
        "count": 2020,
        "answer": 10
    },
    {
        "input": [1, 2, 3],
        "count": 2020,
        "answer": 27
    },
    {
        "input": [2, 3, 1],
        "count": 2020,
        "answer": 78
    },
    {
        "input": [3, 2, 1],
        "count": 2020,
        "answer": 438
    },
    {
        "input": [3, 1, 2],
        "count": 2020,
        "answer": 1836
    },
    {
        "input": [0, 3, 6],
        "count": 2020,
        "answer": 436
    },
    {
        "input": [0, 3, 6],
        "count": 10,
        "answer": 0
    }
];


samples.forEach((sample, i) => {
    test(`finds nth number (index ${i})`, () => {
        const nth = getNthNumber(sample.input, sample.count);
        expect(nth).toBe(sample.answer);
    });
});
