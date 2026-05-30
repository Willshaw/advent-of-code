import { RuleIndex } from './interfaces';
import { deepCopy, getKeyByValue } from '../utils';

// check a rule passes a string
const rulePasses = (rule: string, message: string) => {
    // console.log('checking rule', rule, message);
    const re = new RegExp(rule);
    return message.match(re) ? true : false;
}

// simplify a rule, e.g. ['1 2', 'a', 'b'] -> ab
const simplify_rules = (rules_to_process: RuleIndex, processed_rules: RuleIndex) => {
    // make a regex to check a rule is process
    const re_ab = new RegExp(`^[ab ]+$`);

    // make a regex to find rules that contain all processed rules
    const re_processed = new RegExp(`^[${Object.keys(processed_rules).join(' ')}]$`);

    const new_processed_rules: RuleIndex = {};
    const new_rules_to_process: RuleIndex = {};

    // loop over each rule and substitute out known rules
    for (let i in rules_to_process) {
        if (rules_to_process[i].match(re_ab)) {
            // rule already simplified
            new_processed_rules[i] = rules_to_process[i];
        } else if (rules_to_process[i].match(re_processed)) {
            const simplified = rules_to_process[i].split(' ').reduce(
                (acc: string, cur: string) => {
                    return acc + '' + rules_to_process[cur];
                }
                , ''
            );
            new_processed_rules[i] = simplified;
        } else {
            new_rules_to_process[i] = rules_to_process[i];
        };
    }

    // console.log('proc', processed_rules);
    // console.log('todo', rules_to_process);

    // if (Object.keys(rules_to_process).length) {
    //     return { ...processed_rules, ...simplify_rules(rules_to_process) }
    // }

    return processed_rules;
}

// check a message passes against a list of rules
const isMessageClean = (rules: RuleIndex, message: string) => {
    // there always needs to be an 'a' and 'b' rule to start with
    const a_rule_idx = getKeyByValue(rules, 'a');
    const b_rule_idx = getKeyByValue(rules, 'b');

    // keep track of processed rules
    const processed_rules: RuleIndex = {
        a_rule_idx: 'a',
        b_rule_idx: 'b',
    };
    const rules_to_process: RuleIndex = deepCopy(rules);
    // delete rules_to_process[a_rule_idx];
    // delete rules_to_process[b_rule_idx];

    // simplify the rule
    const simple_rule = simplify_rules(rules_to_process, processed_rules);
    // return rulePasses(simple_rule, message);
    return false;
}

// take a list of messages, returning only clean ones
const clean = (rules: RuleIndex, messages: string[]) => {
    const cleaned = messages.filter((message) => {
        return isMessageClean(rules, message);
    })

    return cleaned;
}

export {
    rulePasses,
    isMessageClean,
    simplify_rules,
    clean,
}
