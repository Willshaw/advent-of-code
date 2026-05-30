import { solve } from './maths.js';
import { splitFileOnNewLine } from '../utils';

const run_18 = () => {
    // const active_cubes = getActiveCubesAfterXCycles()
    const problems = splitFileOnNewLine('../input/18.txt');
    console.log('GO 18, we have this many problems to solve:', problems.length);
}

export {
    run_18,
}
