// import { Problem } from './interfaces';
// import { deepCopy } from '../utils';

// do the maths on a 3 part array
const math = (elements: any[]) => {
    if (elements[1] === '+') {
        return parseInt(elements[0]) + parseInt(elements[2]);
    } else if (elements[1] === '*') {
        return elements[0] * elements[2];
    }
}

// turn a problem string into an array of instructions, nesting brackets
const reduce = (input: string) => {
    // find a simple bracket to resolve, e.g. turn 1 + (2 * 3 + 1) into 1 + 7
    const target = input.match(/\(([0-9]{1,} ?[+|*])+[0-9]{1,}\)/);

    if (target) {
        const elements = target[0].replace(/[^0-9+*]/g, '').split('');
        return math(elements);
    }

    // we couldn't find anything to reduce
    return input;
}

// solve a problem based on an array of instructions
const solve = (input: string) => {
    const elements: any[] = input.split(' ');

    // if chars is length of 3, we have a final reduction we can return
    if (elements.length === 3) {
        return math(elements);
    }

    // if we have more than 3 elements, we reduce the problem down
    return 0;
    // return solve(reduce(input));
}

export {
    reduce,
    solve,
}
