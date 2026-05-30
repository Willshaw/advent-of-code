export interface TicketRule {
    name: string,
    ranges: number[][],
}

export interface TicketData {
    rules: TicketRule[],
    ticket: number[],
    nearby: number[][],
}

export interface IndexedRule {
    [key: string]: any
}