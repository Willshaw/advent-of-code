// get the input file
import fs from 'fs';
import path from 'path';
import { getId, getRow, getColumn, getData } from './boardingPass';

// read boarding passes and convert to an array of arrays
const boarding_pass_file_path = '../input.txt';
const boarding_pass_file = fs.readFileSync(path.resolve(__dirname, boarding_pass_file_path), 'utf-8');
// convert file into array of strings, but filter out those that are not 8 characters
const boarding_passes = boarding_pass_file.split(/\r?\n/).map((line) => line).filter((line) => line.length === 10);

if (boarding_passes.length === 0) {
    throw 'No Boarding Passes!';
}

console.log('=== Finding some boarding pass stuff ===');
const pass_to_use = 'FBFBBFFRLR';
// const pass_to_use = boarding_passes[0];
const row = getRow(pass_to_use);
const column = getColumn(pass_to_use);
const id = getId(row, column);
console.log(
    'Row',
    row,
    'Column',
    column,
    'Id',
    id
);

console.log('=== Get the highest boarding pass ID');

let max_id = 0;

console.log('all boarding passes', boarding_passes.length);
const boarding_passes_real = boarding_passes.filter((pass, index) => {
    // work out max ID and get data
    const pass_data = getData(pass);
    max_id = Math.max(pass_data.id, max_id);
    return index !== 0 && index != boarding_passes.length - 1;
});
console.log('filtered', boarding_passes_real.length);
console.log('max ID', max_id);

console.log('=== Get sequential IDs ===');

// convert boarding passes into data objects and sort
const boarding_passes_sorted = boarding_passes.map((pass) => getData(pass)).sort((a, b) => {
    if (a.id < b.id) {
        return -1;
    }
    if (a.id > b.id) {
        return 1;
    }
    return 0;
});
console.log(boarding_passes_sorted[0]);

// find a sequence of 1,2,3 boaridng pass IDs
