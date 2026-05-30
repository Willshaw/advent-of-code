import { clean } from './messages.js';
import { splitFileOnBlankLine } from '../utils';
import { RuleIndex } from './interfaces.js';

const run_19 = () => {
    const data = splitFileOnBlankLine('../input/19.txt');
    // take the rule number from the start of each rule line and use as an index
    const indexed_rules: RuleIndex = {};
    data[0].forEach((rule_line) => {
        const rule_parts = rule_line.split(': ');
        indexed_rules[parseInt(rule_parts[0])] = rule_parts[1].replace(/"/g, '');
    });
    const clean_messages = clean(indexed_rules, data[1]);
    console.log('GO 19');
}

export {
    run_19,
}
