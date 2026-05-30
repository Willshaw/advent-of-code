import { getNthNumber } from './memoryGame.js';
// import { parseNumbers } from '../utils';

const run_15 = () => {
    const input = [18, 8, 0, 5, 4, 1, 20];

    const limits = [
        2020,
        30000000,
    ]
    limits.forEach((limit) => {
        console.log(`the ${limit} number is ${getNthNumber(input, limit)}`);
    })
}

export {
    run_15,
}
