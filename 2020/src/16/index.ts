import { parseInput, getErrorRate, getFieldsContaining, getMultipleOfFields } from './ticketParser.js';
import { splitFileOnBlankLine } from '../utils';

const run_16 = () => {
    // we wont want the labels like "your ticket:"
    const file_section_labels = new RegExp("^[a-z ]+:$");
    // split the file on blank lines, we should get back
    // [rules,your ticket,nearby]
    const file = splitFileOnBlankLine('../input/16.txt', file_section_labels);
    const ticket_data = parseInput(file);
    const error_rate = getErrorRate(ticket_data.rules, ticket_data.nearby);
    console.log('The error rate is', error_rate);

    // get multiple of all fields containing "departure"
    const multiple = getMultipleOfFields(
        ticket_data,
        getFieldsContaining('departure', ticket_data.rules),
    )
    console.log('the multiple of my departure fields is', multiple);
}

export {
    run_16,
}
