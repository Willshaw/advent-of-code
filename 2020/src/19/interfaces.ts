export interface Rule {
    index: number;
    pattern: string;
}

export interface RuleIndex {
    [key: string]: string
}

// export interface Row extends Array<Boolean>{}
// export interface Slice extends Array<Row>{}
// export interface Grid extends Array<Slice>{}

// export interface Coord {
//     z: number,
//     x: number,
//     y: number,
// }