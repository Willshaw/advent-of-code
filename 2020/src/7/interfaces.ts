export interface Rule {
    name: string,
    amount: number,
}

export interface RuleSet {
    name: string,
    colours: string[],
    rules: Rule[],
}

