import { expect, test } from '@jest/globals';
import { parseTile, createTileState, parseTileSource, arrangeTiles, hasEmptyEdges } from '../../dist/20/tiles.js';

const examples = [
    {
        tiles: [
            [
                'Tile 2311:',
                '..##.#..#.',
                '##..#.....',
                '#...##..#.',
                '####.#...#',
                '##.##.###.',
                '##...#.###',
                '.#.#.#..##',
                '..#....#..',
                '###...#.#.',
                '..###..###',
            ], [
                'Tile 1951:',
                '#.##...##.',
                '#.####...#',
                '.....#..##',
                '#...######',
                '.##.#....#',
                '.###.#####',
                '###.##.##.',
                '.###....#.',
                '..#.#..#.#',
                '#...##.#..',
            ], [
                'Tile 1171:',
                '####...##.',
                '#..##.#..#',
                '##.#..#.#.',
                '.###.####.',
                '..###.####',
                '.##....##.',
                '.#...####.',
                '#.##.####.',
                '####..#...',
                '.....##...',
            ], [
                'Tile 1427:',
                '###.##.#..',
                '.#..#.##..',
                '.#.##.#..#',
                '#.#.#.##.#',
                '....#...##',
                '...##..##.',
                '...#.#####',
                '.#.####.#.',
                '..#..###.#',
                '..##.#..#.',
            ], [
                'Tile 1489:',
                '##.#.#....',
                '..##...#..',
                '.##..##...',
                '..#...#...',
                '#####...#.',
                '#..#.#.#.#',
                '...#.#.#..',
                '##.#...##.',
                '..##.##.##',
                '###.##.#..',
            ], [
                'Tile 2473:',
                '#....####.',
                '#..#.##...',
                '#.##..#...',
                '######.#.#',
                '.#...#.#.#',
                '.#########',
                '.###.#..#.',
                '########.#',
                '##...##.#.',
                '..###.#.#.',
            ], [
                'Tile 2971:',
                '..#.#....#',
                '#...###...',
                '#.#.###...',
                '##.##..#..',
                '.#####..##',
                '.#..####.#',
                '#..#.#..#.',
                '..####.###',
                '..#.#.###.',
                '...#.#.#.#',
            ], [
                'Tile 2729:',
                '...#.#.#.#',
                '####.#....',
                '..#.#.....',
                '....#..#.#',
                '.##..##.#.',
                '.#.####...',
                '####.#.#..',
                '##.####...',
                '##..#.##..',
                '#.##...##.',
            ], [
                'Tile 3079:',
                '#.#.#####.',
                '.#..######',
                '..#.......',
                '######....',
                '####.#..#.',
                '.#...#.##.',
                '#.#####.##',
                '..#.###...',
                '..#.......',
                '..#.###...',
            ],
        ],
        answer: 20899048083289,
    }
];

test(`tile can be decoded`, () => {
    const tile_source = [
        'Tile 2311:',
        '..##.#..#.',
        '##..#.....',
        '#...##..#.',
        '####.#...#',
        '##.##.###.',
        '##...#.###',
        '.#.#.#..##',
        '..#....#..',
        '###...#.#.',
        '..###..###',
    ]
    const tile = parseTile(tile_source);
    expect(tile.index).toBe(2311);
    expect(tile.map[0]).toEqual(tile_source.slice(1)[0].split(''));
    // normal rotation n
    expect(tile.states.normal.n.top).toEqual(tile_source[1].split(''));
    expect(tile.states.normal.n.right).toEqual('...#.##..#'.split(''));
    expect(tile.states.normal.n.bottom).toEqual(tile_source[tile_source.length - 1].split(''));
    expect(tile.states.normal.n.left).toEqual('.#####..#.'.split(''));

});

test(`correctly finds empty edges`, () => {
    const tile = {
        states: {
            normal: {
                n: {
                    matches: {
                        top: [],
                        left: [],
                        bottom: [1],
                        right: []
                    },
                },
            },
        },
    };
    // should be true
    expect(hasEmptyEdges(tile,['top'])).toBe(true);
    expect(hasEmptyEdges(tile,['top','left'])).toBe(true);
    expect(hasEmptyEdges(tile,['top','left','right'])).toBe(true);
    // should be false
    expect(hasEmptyEdges(tile,['bottom'])).toBe(false);
    expect(hasEmptyEdges(tile,['top','bottom'])).toBe(false);
    expect(hasEmptyEdges(tile,['top','left','bottom'])).toBe(false);
});

examples.forEach((example, i) => {
    test(`can sort tiles into grid (index ${i})`, () => {
        // const grid_size = Math.sqrt(example.tiles.length);
        // const grid_max = grid_size.length - 1;
        const parsed_tiles = parseTileSource(example.tiles);
        const arranged_tiles = arrangeTiles(parsed_tiles);
        // const top_left = arranged_tiles;
        // console.log('top left arranged tile!', top_left.index);
        // const top_right = arranged_tiles[0][grid_max].index;
        // const bottom_left = arranged_tiles[grid_max][0].index;
        // const bottom_right = arranged_tiles[grid_max][grid_max].index;
        // const answer = top_left * top_right * bottom_left * bottom_right;
        // expect(answer).toBe(example.answer);
    });
});
