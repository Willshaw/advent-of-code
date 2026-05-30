import { parseNumbers } from '../utils';
import { findSequenceError } from './sequence';

const run_9 = () => {
    // read console boot system
    const numbers = parseNumbers('../../input/9.txt');

    // loop over numbers in batches of 25, until we find a number not made up of it's preamble
    const preamble = 25;
    const count_in_set = 2;
    const error = findSequenceError(numbers, preamble, count_in_set);

    console.log('the error number is', error);
}

export {
    run_9,
}
