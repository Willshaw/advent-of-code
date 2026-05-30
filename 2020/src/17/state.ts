// import { Grid, Slice, Row, Coord } from './interfaces';
// import { deepCopy } from '../utils';

// /**
//  * create an inactive row (1x3)
//  */
// const createInactiveRow = (max_index: number = 3) => {
//     const row: Row = [];

//     for(let y = 0; y < max_index; y++) {
//         row.push(false);
//     }
//     return row;
// }

// /**
//  * create an inactive slice (3x3)
//  */
// const createInactiveSlice = (max_index:number = 3) => {
//     const slice: Slice = [];

//     for(let x = 0; x < max_index; x++) {
//         slice.push(createInactiveRow(max_index));
//     }
//     return slice;
// }

// /**
//  * create an inactive grid (3x3x3)
//  */
// const createInactiveGrid = (max_index: number = 3) => {
//     const grid: Grid = [];

//     for(let z = 0; z < max_index; z++) {
//         grid.push(createInactiveSlice(max_index));
//     }
//     return grid;
// }


// /**
//  * return the cubes next state
//  * is active and has 2 or 3 active neihbors, it stays active, otherwise inactive
//  * is inactive and has exactly 3 active neighbors, becomes active, otherwise remains inactive
//  */
// const getNextState = (current_state: Grid, current_cycle: number, target_cycles: number): Grid => {
//     const next_state = transformState(current_state);

//     if (current_cycle === target_cycles) {
//         return next_state;
//     }
//     return getNextState(current_state,current_cycle+1,target_cycles);
// }

// /**
//  * process any active and inactive node changes
//  * - shrink the grid to ignore any fully blank slices
//  * - expand the grid if we have any new slices
//  * - cube is active + exactly 2 or 3 of its neighbors are also active, the cube remains active. Otherwise, the cube becomes inactive.
//  * - cube is inactive + exactly 3 of its neighbors are active, the cube becomes active. Otherwise, the cube remains inactive.
//  */
// const transformState = (state: Grid) => {
//     // expand the entire state to include the inactive outer shell
//     let new_state = deepCopy(state);
    
//     new_state = expandState(state);

//     // process every cube in the grid
//     new_state = evaluateCubes(new_state);

//     // shrink the gride to remove any fully inactive plane
//     // new_state = shrinkState(new_state);

//     return new_state;
// }

// /**
//  * expand the state/grid to add an inactive outer shell
//  * - false at the start and end of every row
//  * - empty rows at the start and end of every slice
//  * - 2 empty slices at the top and bottom of the grid
//  */
// const expandState = (state: Grid) => {
//     // work out grid size and target size
//     const current_grid_size = state[0][0].length;
//     const expanded_grid_size = current_grid_size + 2;
//     // add an empty slice beneath
//     const new_state = [createInactiveSlice(expanded_grid_size)];
//     // add each existing state, but with new rows and new entries on existing rows
//     state.forEach((slice) => {
//         new_state.push(
//             [
//                 createInactiveRow(expanded_grid_size),
//                 ...slice.map((row) => [false,...row,false]),
//                 createInactiveRow(expanded_grid_size),
//             ]
//         )
//     });
//     // add an empty slice on top
//     new_state.push(createInactiveSlice(expanded_grid_size));
//     return new_state;
// }

// /**
//  * evalute each cube, get its 26 neighors and return true or false if it is on or off
//  */
// const evaluateCubes = (state: Grid) => {
//     const new_state: Grid = deepCopy(state);
    
//     // loop over every cube, pass in the count of active neighbors and it's current state
//     state.forEach((slice,z) => {
//         slice.forEach((row,x) => {
//             row.forEach((is_active,y) => {
//                 // get active neighbors
//                 const active_neighbors = countActiveNeighbors({z,x,y},state);
//                 // change state of any cubes that need it
//                 if(is_active) {
//                     new_state[z][x][y] = (active_neighbors >= 2 && active_neighbors <= 3);
//                 } else {
//                     new_state[z][x][y] = (active_neighbors === 3);
//                 }
//             });
//         });
//     });
//     return new_state;
// }

// /**
//  * count the active neighbors of a co-ordinate
//  */
// const countActiveNeighbors = (cube:Coord, state:Grid) => {
//     let count_active = 0;
//     // we need every other co-ordinate with a difference of 1
//     for(let z = -1; z <= 1; z++) {
//         // skip if there is no slice to evaluate
//         if(typeof state[cube.z+z] === 'undefined') {
//             continue;
//         }
//         for(let x = -1; x <= 1; x++) {
//             // skip if there is no row to evaluate
//             if(typeof state[cube.z+z][cube.x+x] === 'undefined') {
//                 continue;
//             }
//             for(let y = -1; y <= 1; y++) {
//                 // skip if there is no value before or after to evaluate
//                 if(typeof state[cube.z+z][cube.x+x][cube.y+y] === 'undefined') {
//                     continue;
//                 }
//                 // skip the provided cooord
//                 if(
//                     cube.z === 0
//                     && cube.x === 0
//                     && cube.y === 0
//                 ) {
//                     continue;
//                 }
//                 count_active += state[cube.z+z][cube.x+x][cube.y+y] ? 1 : 0;
//             }
//         }
//     }
//     /**
//      * z,x,y-1
//      * z,x,y+1
//      * 
//      * z,x-1,y
//      * z,x-1,y-1
//      * z,x-1,y+1
//      * 
//      * z,x+1,y
//      * z,x+1,y-1
//      * z,x+1,y+1
//      * 
//      * z-1,x,y
//      * 
//      * z-1,x,y-1
//      * z-1,x,y+1
//      * 
//      * z-1,x-1,y
//      * z-1,x-1,y-1
//      * z-1,x-1,y+1
//      * 
//      * z-1,x+1,y
//      * z-1,x+1,y-1
//      * z-1,x+1,y+1
//      * 
//      * z+1,x,y
//      * 
//      * z+1,x,y-1
//      * z+1,x,y+1
//      * 
//      * z+1,x-1,y
//      * z+1,x-1,y-1
//      * z+1,x-1,y+1
//      * 
//      * z+1,x+1,y
//      * z+1,x+1,y-1
//      * z+1,x+1,y+1
//      */ 
//     return count_active;
// }

// /**
//  * remove any plane that is full of false/inactive cubes
//  */
// const shrinkState = (state: Grid) => {
//     // remove top slice and bottom slice
//     const new_state = deepCopy(state);
//     new_state.pop();
//     new_state.shift();
//     // for each remaining state, remove the top and bottom rows, and start/end values of each remaining row
//     new_state.forEach((slice) => {
//         slice.pop();
//         slice.shift()
//         slice.forEach((row) => {
//             row.pop();
//             row.shift();
//         });
//     });
//     return new_state;
// }

// /**
//  * return a delicious triple reduction of the 3d grid
//  */
// const countActiveCubesInGrid = (state: Grid) => {
//     return state.reduce(
//         (prev, curr) => prev + countActiveCubesInSlice(curr),
//         0
//     );
// }

// /**
//  * return a delicious double reduction of the 2d slice
//  */
// const countActiveCubesInSlice = (slice: Slice) => {
//     return slice.reduce(
//         (prev, curr) => prev + countActiveCubesInRow(curr),
//         0
//     );
// }

// /**
//  * return a delicious reduction of the row
//  */
// const countActiveCubesInRow = (row: Row) => {
//     return row.reduce(
//         (prev, curr) => prev + (curr ? 1 : 0),
//         0
//     );
// }

// // assign any rules we can
// const getActiveCubesAfterXCycles = (start_state: Grid, cycles: number) => {
//     const final_state = getNextState(start_state,1,cycles);
//     const count_active = countActiveCubesInGrid(final_state);
//     return count_active;
// }

// export {
//     expandState,
//     shrinkState,
//     createInactiveRow,
//     createInactiveSlice,
//     countActiveCubesInRow,
//     countActiveCubesInGrid,
//     countActiveCubesInSlice,
//     getActiveCubesAfterXCycles,
// }
