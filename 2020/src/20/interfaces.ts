export interface Tile {
    index: number;
    states: {
        normal: {
            n: TileState;
            e: TileState;
            s: TileState;
            w: TileState;
        },
        mirror: {
            n: TileState;
            e: TileState;
            s: TileState;
            w: TileState;
        }
    },
    map: string[][];
}

export interface TileState {
    top: string;
    left: string;
    right: string;
    bottom: string;
    matches: {
        top: number[];
        left: number[];
        right: number[];
        bottom: number[];
    };
}

// export interface Tiles {
//     [key: ]: string
// }
