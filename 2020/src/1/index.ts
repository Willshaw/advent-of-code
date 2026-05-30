import { parse } from './expenseReportParse';
import { findMultiple } from './expenseReport';

const run_1 = () => {
    // read console boot system
    const input = parse('../../input/8.txt');

    // find which 2 numbers add up to 2020
    const res_1 = findMultiple(input, 2020, 2);
    console.log(res_1);

}

export {
    run_1,
}
