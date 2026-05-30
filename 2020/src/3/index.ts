// // get the input file
// import fs from 'fs';
// import path from 'path';
// import { getId, getRow, getColumn, getData } from './boardingPass';

// // read boarding passes and convert to an array of arrays
// const boarding_pass_file_path = '../input.txt';
// const boarding_pass_file = fs.readFileSync(path.resolve(__dirname, boarding_pass_file_path), 'utf-8');
// // convert file into array of strings, but filter out those that are not 8 characters
// const boarding_passes = boarding_pass_file.split(/\r?\n/).map((line) => line).filter((line) => line.length === 10);

// if (boarding_passes.length === 0) {
//     throw 'No Boarding Passes!';
// }

console.log('=== Day 3 ===');
