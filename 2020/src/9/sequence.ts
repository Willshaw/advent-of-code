import { combinations } from '../utils';

const findSequenceError = (numbers: number[], preamble: number, count_in_set: number) => {
    // we must have numbers!
    if (numbers.length === 0) {
        throw '!! No comands loaded !!';
    }

    numbers.forEach((n, i) => {
        // skip preamble
        if (i < preamble) {
            return;
        }
        const slice_numbers = numbers.slice(i - 1, i - 1 + preamble);
        const possible_combinations = combinations(slice_numbers, 2);
        console.log(possible_combinations);
    })

    let error = 0;

    return error;
}

export {
    findSequenceError,
}
