// import { describe, expect, test } from '@jest/globals';
// import { getId, getRow, getColumn } from '../dist/boardingPass';

// const fixtures = [
//     {
//         input: 'BFFFBBFRRR',
//         row: 70,
//         column: 7,
//         id: 567,
//     },
//     {
//         input: 'FFFBBBFRRR',
//         row: 14,
//         column: 7,
//         id: 119,
//     },
//     {
//         input: 'BBFFBBFRLL',
//         row: 102,
//         column: 4,
//         id: 820,
//     },
// ]

// test('correctly builds ID', () => {
//     fixtures.forEach((fixture) => {
//         const row = getRow(fixture.input);
//         const column = getColumn(fixture.input);
//         const id = getId(row, column);

//         expect(row).toBe(fixture.row);
//         expect(column).toBe(fixture.column);
//         expect(id).toBe(fixture.id);
//     });
// });