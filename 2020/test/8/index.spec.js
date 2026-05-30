import { expect, test } from '@jest/globals';
import { execute, findInfiniteLoop, findInstructionToCorrect } from '../../dist/8/consoleBoot.js';

const commands = [
    {
        type: 'nop',
        value: 0,
    },
    {
        type: 'nop',
        value: 0,
    }, {
        type: 'acc',
        value: 1,
    }, {
        type: 'jmp',
        value: 4,
    }, {
        type: 'acc',
        value: 3,
    }, {
        type: 'jmp',
        value: -3,
    }, {
        type: 'acc',
        value: -99,
    }, {
        type: 'acc',
        value: 1,
    }, {
        type: 'jmp',
        value: -4,
    }, {
        type: 'acc',
        value: 6,
    }
];

const commands_correct = [
    {
        type: 'nop',
        value: 0,
    },
    {
        type: 'nop',
        value: 0,
    }, {
        type: 'acc',
        value: 1,
    }, {
        type: 'jmp',
        value: 4,
    }, {
        type: 'acc',
        value: 3,
    }, {
        type: 'jmp',
        value: -3,
    }, {
        type: 'acc',
        value: -99,
    }, {
        type: 'acc',
        value: 1,
    }, {
        type: 'nop',
        value: -4,
    }, {
        type: 'acc',
        value: 6,
    }
]

test('correctly understands a acc', () => {
    const next = execute({
        type: 'acc',
        value: 5,
    }, 1, 1);
    expect(next.accumalator).toBe(6);
    expect(next.command_index).toBe(2);
});
test('correctly understands a jmp', () => {
    const next = execute({
        type: 'jmp',
        value: -3,
    }, 10, 1);
    expect(next.accumalator).toBe(1);
    expect(next.command_index).toBe(7);
});
test('correctly understands a nop', () => {
    const next = execute({
        type: 'nop',
        value: 99,
    }, 10, 1);
    expect(next.accumalator).toBe(1);
    expect(next.command_index).toBe(11);
});

test('correctly finds accumalator before loop', () => {
    const detail = findInfiniteLoop(commands);
    expect(detail.accumalator).toBe(5);
    expect(detail.success).toBeFalsy();
});

test('completes program successfully', () => {
    const detail = findInfiniteLoop(commands_correct);
    expect(detail.accumalator).toBe(8);
    expect(detail.success).toBeTruthy();
});

test('corrects broken commands', () => {
    const detail = findInstructionToCorrect(commands);
    expect(detail.accumalator).toBe(8);
    expect(detail.success).toBeTruthy();
});
