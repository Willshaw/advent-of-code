import { arrangeTiles, parseTileSource } from './tiles.js';
import { splitFileOnBlankLine } from '../utils';
import { Tile } from './interfaces.js';

const run_20 = () => {
    const data = splitFileOnBlankLine('../input/20.txt');
    const tiles = parseTileSource(data);
    // const arranged = arrangeTiles(tiles);
}

export {
    run_20,
}
