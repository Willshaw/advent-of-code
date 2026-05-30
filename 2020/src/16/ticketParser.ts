import { TicketData, TicketRule, IndexedRule } from './interfaces';
// // import { orderNumberArray } from '../utils';

const parseInput = (file: string[][]) => {
    const ticket_data: TicketData = {
        rules: file[0].map((rule) => {
            return {
                name: rule.split(': ')[0],
                ranges: rule
                    .split(': ')[1]
                    .split(' or ')
                    .map((rule_part) => {
                        return rule_part.split('-').map((num) => parseInt(num));
                    })
            }
        }),
        ticket: file[1][0].split(',').map((num) => parseInt(num)),
        nearby: file[2].map((ticket) => {
            return ticket.split(',').map((num) => parseInt(num));
        }),
    }
    return ticket_data
}

const getErrorRate = (rules: TicketRule[], nearby: number[][]) => {
    let error_rate = 0;

    let invalid_values: number[] = [];

    // send each ticket to be validated, and store any invalid values
    nearby.forEach((ticket) => {
        invalid_values = invalid_values.concat(getErrorsForTicket(rules, ticket));
    });

    error_rate = invalid_values.reduce(
        (prev, current) => { return prev + current },
        0
    )

    return error_rate;
}

const getErrorsForTicket = (rules: TicketRule[], ticket: number[]) => {
    const invalid_values: number[] = [];

    ticket.forEach((value) => {
        if (!canValueBeValid(rules, value)) {
            invalid_values.push(value);
        };
    });

    return invalid_values;
}

const canValueBeValid = (rules: TicketRule[], value: number) => {
    // if the value can be valid, return true
    for (let i = 0; i < rules.length; i++) {
        const rule = rules[i];
        for (let j = 0; j < rule.ranges.length; j++) {
            const range = rule.ranges[j];
            if (
                value >= range[0]
                && value <= range[1]
            ) {
                return true;
            }
        }
    }

    return false
}

// return all fields containing target value, sorted alphabetically
const getFieldsContaining = (target: string, rules: TicketRule[]) => {
    return rules
        .filter((rule) => rule.name.includes(target))
        .map((rule) => rule.name)
        .sort();
}

const getMultipleOfFields = (
    ticket_data: TicketData,
    fields: string[],
) => {
    // loop over all nearby tickets, and discard invalid ones
    const valid_tickets = ticket_data.nearby.filter((nearby) => getErrorsForTicket(ticket_data.rules, nearby).length === 0);
    // get a list of values per index, e.g. tickets [1,2,3],[4,5,6] we want an array [ [1,4],[2,5],[3,6] ]
    const indexed_values: number[][] = [];

    valid_tickets.forEach((nearby) => {
        nearby.forEach((value, index) => {
            if (typeof indexed_values[index] === 'undefined') {
                indexed_values[index] = [];
            }
            indexed_values[index].push(value);
        });
    });
    const possible_indexed_rules: IndexedRule = {};

    // loop over the rules, find out which set of values are valid, assign that rule that index
    ticket_data.rules.forEach((rule) => {
        loop_indexed: for (let i = 0; i < indexed_values.length; i++) {
            const values_to_check = indexed_values[i];
            // check each value fits in the rule, if any value does not, break
            loop_values: for (let j = 0; j < values_to_check.length; j++) {
                if (!canValueBeValid([rule], values_to_check[j])) {
                    // console.log('breaking as this rule cannot be this index', i, values_to_check[j]);
                    continue loop_indexed;
                }
            }
            // if every value fits in the rule, assign the rule this index
            if (typeof possible_indexed_rules[rule.name] === 'undefined') {
                possible_indexed_rules[rule.name] = [];
            }
            if (possible_indexed_rules[rule.name].indexOf(i) === -1) {
                possible_indexed_rules[rule.name].push(i);
            }
        }
    });

    // now we know where the rules can go, assign any rules we know for sure
    const indexed_rules: string[] = assignRules(possible_indexed_rules, []);
    // loop over the fields we're after, get it's index, get it's value from your ticket
    const multiple: number[] = [];
    for (let i in fields) {
        const rule_index = indexed_rules.indexOf(fields[i]);
        multiple.push(ticket_data.ticket[rule_index]);
    }
    return multiple.reduce(
        (prev: number, curr: number) => curr * prev,
        1
    );
}

// assign any rules we can
const assignRules = (possible_indexed_rules: IndexedRule, existing_indexed_rules: string[]): string[] => {
    // check if we only have 1 possible index for a rule
    for (let rule in possible_indexed_rules) {
        if (possible_indexed_rules[rule].length === 1) {
            existing_indexed_rules[possible_indexed_rules[rule][0]] = rule;
            delete possible_indexed_rules[rule];
        }
    }

    // recursive call if we still have keys to assign, otherwise return
    if (Object.keys(possible_indexed_rules).length) {
        // now remove any assigned possible indexes from possible rules
        for (let i in existing_indexed_rules) {
            for (let rule in possible_indexed_rules) {
                possible_indexed_rules[rule] = possible_indexed_rules[rule]
                    .filter((r: number) => r + '' !== i);
            }
        }

        return assignRules(possible_indexed_rules, existing_indexed_rules);
    }

    return existing_indexed_rules;
}

export {
    parseInput,
    getErrorRate,
    getFieldsContaining,
    getMultipleOfFields,
}
