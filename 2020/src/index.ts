const fs = require('fs');
const readline = require("readline");

import { run_1 } from './1/index';
import { run_2 } from './2/index';
import { run_7 } from './7/index';
import { run_8 } from './8/index';
import { run_9 } from './9/index';
import { run_10 } from './10/index';
import { run_15 } from './15/index';
import { run_16 } from './16/index';
import { run_17 } from './17/index';
import { run_18 } from './18/index';
import { run_19 } from './19/index';
import { run_20 } from './20/index';
import { run } from 'node:test';

const provided_solution = parseInt(process.argv[2]);

const solutions: (() => void)[] = [];
solutions.push(
    run_1,
    run_2,
    run_7,
    run_8,
    run_9,
    run_10,
    run_15,
    run_16,
    run_17,
    run_18,
    run_19,
    run_20,
);

// get list of solution numbers
const solution_numbers = Object.keys(solutions)
    .map((i) => solutions[parseInt(i)].name.replace(/run_/, ''));

const checkValidSolution = (i: number) => {
    return solution_numbers.includes('' + i);
}

const runSolution = (solution: number) => {
    if (!checkValidSolution(solution)) {
        console.log(`!! ${solution} is not a valid solution !!`);
        askForSolution();
    } else {
        console.log(`\n>> Running solution ${solution}\n`);
        solutions[solution_numbers.indexOf(solution + '')]();
        process.exit();
    }
}

const askForSolution = () => {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    rl.question(
        `Choose solution [${solution_numbers}]`,
        function (solution: number) {
            // validate index
            rl.close();
            if (!checkValidSolution(solution)) {
                console.log('!! please choose a valid solution !!');
                askForSolution();
            }
            runSolution(solution);
        });
}

if (!provided_solution || typeof provided_solution !== 'number') {
    askForSolution();
} else {
    runSolution(provided_solution);
}
