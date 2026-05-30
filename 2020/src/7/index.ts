import { parse } from './luggageRuleParser';
import { directRulesContaining, rulesContaining } from './luggageRules';

const run_7 = () => {
    // read boarding passes and convert to an array of arrays
    const luggage_rules = parse('../../input/7.txt');

    if (luggage_rules.length === 0) {
        throw 'No Luggage Rules!';
    }

    console.log(luggage_rules[0]);

    console.log('=== How many bag colours can eventually hold one shiny gold bag? ===');
    const target_colour = 'shiny gold';

    // get rules that directly can hold gold bags
    const direct_gold_bag_rules = directRulesContaining(target_colour, luggage_rules);
    console.log(direct_gold_bag_rules.map((rule) => rule.name));

    // get all rules for gold bags
    const all_gold_rule_bags = rulesContaining(target_colour, luggage_rules);
    console.log(all_gold_rule_bags.length);
}

export {
    run_7,
}
