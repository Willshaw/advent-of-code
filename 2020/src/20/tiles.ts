import { match } from 'assert';
import { deepCopy, mirrorArray, rotateArray } from '../utils';
import { Tile, TileState } from './interfaces';
// import { deepCopy, getKeyByValue } from '../utils';

const counter_sides = {
    top: 'bottom',
    bottom: 'top',
    left: 'right',
    right: 'left',
};

const findMatches = (tile: Tile, tiles: Tile[]) => {
    const matched_tile = deepCopy(tile);

    // check against every other tile
    for (const state in matched_tile.states) {
        // in each state, see if one of the edges matches an edge on another tiles state
        tiles.forEach((comp: Tile) => {
            // skip self
            if (comp.index !== matched_tile.index) {
                for (const comp_state in comp.states) {
                    // @ts-ignore: typescript is pissing me off
                    for (const orientation in comp.states[comp_state]) {
                        // @ts-ignore: typescript is pissing me off
                        Object.keys(counter_sides).forEach((side) => {
                            // @ts-ignore: typescript is pissing me off
                            const matched_side = matched_tile.states[state][orientation][side];
                            // @ts-ignore: typescript is pissing me off
                            const comp_side = comp.states[comp_state][orientation][counter_sides[side]];
                            if (matched_side.join('') === comp_side.join('')) {
                                // @ts-ignore: typescript is pissing me off
                                matched_tile.states[state][orientation].matches[side].push(comp.index);
                            }
                        });
                    }
                }
            }
        });
    }

    return matched_tile;
}

// return true if a tile has empty matches on the proposed edges
const hasEmptyEdges = (tile: Tile, edges: string[]) => {
    // we check each state and orientation, and look for non matched edges
    loop_state: for(const state in tile.states) {
        // @ts-ignore: typescript is pissing me off
        loop_orientation: for(const orientation in tile.states[state]) {
            const edge_length = edges.length;
            let edges_empty: Boolean = false;
            loop_edge: for(let i = 0; i < edge_length; i++) {
                const edge = edges[i];
                // @ts-ignore: typescript is pissing me off
                edges_empty = tile.states[state][orientation].matches[edge].length === 0;
            }
            // if both edges match we can break the loop
            if(edges_empty) {
                return true;
            }
        }
    };
    return false;
}

// arrange the tiles, so that the sides match. the grid will always be square
const arrangeTiles = (tiles: Tile[]) => {
    const arranged: Tile[][] = [];

    // go over every tile, and store any matches it might have
    const matched = tiles.map((tile: Tile) => { return findMatches(tile, tiles); });
console.log('first matched',matched[0]);
    // we can find the possible corners easily
    const corners = {
        top_left: matched.filter((tile) => {return hasEmptyEdges(tile,['top','left'])}),
        top_right: matched.filter((tile) => {return hasEmptyEdges(tile,['top','right'])}),
        bottom_left: matched.filter((tile) => {return hasEmptyEdges(tile,['bottom','left'])}),
        bottom_right: matched.filter((tile) => {return hasEmptyEdges(tile,['bottom','right'])}),
    }

    // console.log(
    //     tiles.length,
    //     'corners',
    //     corners
    // );

    // search for tiles with only a single match
    // console.log(tiles.filter((tile) => {
    //     return
    //     tile.matches.left.length === 1
    //         && tile.matches.right.length === 1
    //         && tile.matches.top.length === 1
    //         && tile.matches.bottom.length === 1
    // }));

    return [arranged];
}

// create a tile
const createTileState = (tile_map: string[][], rotation: string = 'n', create_mirror: boolean = false) => {
    let mutated_map = deepCopy(tile_map);

    if (create_mirror) {
        mutated_map = mirrorArray(mutated_map);
    }

    switch (rotation) {
        case 'n':
            // do nothing, assume map is passed in as 'n' noth facing
            break;
        case 'e':
            // rotate the tile 90 degrees
            mutated_map = rotateArray(mutated_map);
            break;
        case 's':
            // rotate the tile 180 degrees
            mutated_map = rotateArray(mutated_map, 180);
            break;
        case 'w':
            // rotate the tile -90/270 degrees
            mutated_map = rotateArray(mutated_map, 270);
            break;
        default:
            throw 'invalid rotation supplied';
    }

    return {
        top: mutated_map[0],
        bottom: mutated_map[mutated_map.length - 1],
        left: mutated_map.reduce((acc: string[], cur: string[]) => { acc.push(cur[0]); return acc; }, []),
        right: mutated_map.reduce((acc: string[], cur: string[]) => { acc.push(cur[cur.length - 1]); return acc; }, []),
        matches: {
            top: [],
            left: [],
            right: [],
            bottom: [],
        },
    }
}

// parse all tiles in a source
const parseTileSource = (tile_source: string[][]) => {
    return tile_source.filter((item) => item.length).map(parseTile);
}

// take a tile source, with Tile 1234: label and turn into object
const parseTile = (tile_source: string[]) => {
    const tile_map = tile_source.slice(1).map((row) => { return row.split('') });
    const new_tile: Tile = {
        index: parseInt(tile_source[0].replace(/[^0-9]/g, '')),
        map: tile_map,
        states: {
            normal: {
                n: createTileState(tile_map),
                e: createTileState(tile_map, 'e'),
                s: createTileState(tile_map, 's'),
                w: createTileState(tile_map, 'w'),
            },
            mirror: {
                n: createTileState(tile_map, 'n', true),
                e: createTileState(tile_map, 'e', true),
                s: createTileState(tile_map, 's', true),
                w: createTileState(tile_map, 'w', true),
            },
        }
    };
    return new_tile;
}

export {
    arrangeTiles,
    parseTileSource,
    parseTile,
    createTileState,
    hasEmptyEdges,
}
