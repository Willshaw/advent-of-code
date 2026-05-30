import { History } from './interfaces';
// import { orderNumberArray } from '../utils';

const getLastOccurences = (history: number[], target: number, count: number) => {
    const length = history.length;
    const indexes: number[] = [];
    for (let i = length - 1; i >= 0; i--) {
        // console.log('checking', history[i], target, history, i);
        if (history[i] === target) {
            indexes.push(i);
        }
        if (indexes.length === count) {
            // console.log('early indexes', indexes);
            return indexes;
        }
    }
    // console.log('return indexes', indexes);
    return indexes;
}

const getNthNumber = (input: number[], limit: number) => {
    // we must have numbers!
    if (input.length === 0) {
        throw '!! No input loaded !!';
    }

    // we only need the last spoken occurance, not the full history for part 1. history _must_ have 0 at least, we'll need it
    const history: History = {
        0: []
    };
    input.forEach((i, idx) => {
        // log the number, and the index in the history.
        history[i] = [idx];
    });
    let last = input[input.length - 1];
    // start the count at the length of the input
    let index = input.length - 1;
    // limit = 10;
    while (index < limit - 1) {
        const next_index = index + 1;
        // if the number has only been spoken once, make the next number 0
        if (history[last].length === 1) {
            history[0].push(next_index);
            // as it is new, the new last number will be 0
            last = 0;
        } else {
            // if it's been spoken twice, get the diff of the 2 indexes
            const diff = history[last][1] - history[last][0];
            if (typeof history[diff] === 'undefined') {
                // create the index array if this is the first time
                history[diff] = [next_index];
            } else {
                // push the index if we have had 1 occurence
                history[diff].push(next_index);
            }
            last = diff;
        }
        // remove an index if we now have more than 2
        if (history[last].length > 2) {
            history[last].shift();
        }
        index++;
    }
    return last;
}

export {
    getNthNumber,
}
