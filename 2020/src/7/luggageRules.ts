import { RuleSet } from './interfaces';

// return an array of rules that contain a target colour
const directRulesContaining = (target_colour: string, rules: RuleSet[]) => {
    return rules.filter((rule) => rule.colours.includes(target_colour));
}

// return an array of rules that contain a target colour
const rulesContaining = (target_colour: string, rules: RuleSet[]) => {
    const rules_containing: RuleSet[] = [];

    // recursively call rules containing taget colour until we have no rules that contain it
    // direct_rules.forEach((rule) => {
    //     // does anything contain it?
    //     const parents = directRulesContaining(rule.name, rules);
    //     if (parents.length) {
    //         rulesContaining(rule.name, rules);
    //     } else {
    //         rules_containing.push(rule);
    //     }
    // });

    return rules_containing;
}

export {
    directRulesContaining,
    rulesContaining,
}
