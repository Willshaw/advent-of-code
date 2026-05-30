// get the input file
import fs from 'fs';
import path from 'path';

import { RuleSet } from './interfaces';

const parse = (path_to_rules: string) => {
    // read boarding passes and convert to an array of arrays
    const rules_file = fs.readFileSync(path.resolve(__dirname, path_to_rules), 'utf-8');
    // convert file into array of strings, but filter out those that are not 8 characters
    const rules: RuleSet[] = rules_file.split(/\r?\n/).map((line) => {
        const arr_line = line
            .replace(/bags? ?/g, '')
            .split(' contain ');

        // simplify the rule e.g. 1 red bag, 2 blue bags. -> 1 red,2 blue
        const simplify = arr_line[1]
            .replace(/ .$/, '')
            .replace(/ , /g, ',');

        return {
            name: arr_line[0],
            colours: simplify
                .replace(/[0-9] /g, '')
                .split(','),
            rules: simplify
                .split(',')
                .map((rule) => {
                    const arr_rule = rule.split(/ (.*)/);
                    return {
                        name: arr_rule[1].replace(/ \.$/, ''),
                        amount: parseInt(arr_rule[0])
                    }
                }),
        }
    });

    return rules;
}

export {
    parse,
}
