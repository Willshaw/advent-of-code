import { expect, test } from '@jest/globals';
import { rulePasses, simplify_rules, isMessageClean, clean } from '../../dist/19/messages.js';

const examples = [
    // {
    //     rules: [
    //         '4 1 5',
    //         '2 3 | 3 2',
    //         '4 4 | 5 5',
    //         '4 5 | 5 4',
    //         'a',
    //         'b',
    //     ],
    //     messages: [
    //         'ababbb',
    //         'bababa',
    //         'abbbab',
    //         'aaabbb',
    //         'aaaabbb',
    //     ],
    //     answer: 2,
    // },
    {
        rules: {
            0: '1 2',
            1: 'a',
            2: 'b'
        },
        messages: [
            'ab',
            'xy'
        ],
        answer: 1,
    }
];

test(`rules can be checked`, () => {
    expect(rulePasses('a', 'a')).toBe(true);
    expect(rulePasses('a', 'b')).toBe(false);
    expect(rulePasses('aba', 'aba')).toBe(true);
    expect(rulePasses('aba', 'xyz')).toBe(false);
});

test(`can simplify a rule`, () => {
    expect(simplify_rules(['1 2', 'a', 'b'])).toBe('ab');
});

// examples.forEach((example, i) => {
//     test(`identifies number of correct messages (index ${i})`, () => {
//         const answer = clean(example.rules, example.messages).length;
//         expect(answer).toBe(example.answer);
//     });
// });
