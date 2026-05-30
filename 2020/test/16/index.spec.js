import { expect, test } from '@jest/globals';
import { getErrorRate, getFieldsContaining, getMultipleOfFields } from '../../dist/16/ticketParser.js';

const samples = [
    {
        rules: [
            { name: 'class', ranges: [[1, 3], [5, 7]] },
            { name: 'row', ranges: [[6, 11], [33, 44]] },
            { name: 'seat', ranges: [[13, 40], [45, 50]] },
        ],
        ticket: [7, 1, 14],
        nearby: [
            [7, 3, 47],
            [40, 4, 50],
            [55, 2, 20],
            [38, 6, 12],
        ],
        result: 71,
        multiple: 98,
    },
    // only has valid nearby tickets, so error rate is 0
    {
        rules: [
            { name: 'class', ranges: [[0, 1], [4, 19]] },
            { name: 'row', ranges: [[0, 5], [8, 19]] },
            { name: 'seat', ranges: [[0, 13], [16, 19]] },
        ],
        ticket: [11, 12, 13],
        nearby: [
            [3, 9, 18],
            [15, 1, 5],
            [5, 14, 9],
        ],
        result: 0,
        multiple: 1716,
    }
];

test(`it can find all fields contianing a target word`, () => {
    const fields = getFieldsContaining(
        'foo',
        [
            { name: 'a foo', ranges: [] },
            { name: 'foo a', ranges: [] },
            { name: 'a', ranges: [] },
            { name: 'a foo a', ranges: [] },
        ]
    );
    expect(fields.sort().join('')).toBe('a fooa foo afoo a');
});

samples.forEach((sample, i) => {
    test(`finds error rate (index ${i})`, () => {
        const rate = getErrorRate(sample.rules, sample.nearby);
        expect(rate).toBe(sample.result);
    });
    test(`finds multiple of certain fields (index ${i})`, () => {
        const multiple = getMultipleOfFields(
            {
                rules: sample.rules,
                ticket: sample.ticket,
                nearby: sample.nearby,
            },
            ['seat', 'row', 'class']
        );
        expect(multiple).toBe(sample.multiple);
    });
});
