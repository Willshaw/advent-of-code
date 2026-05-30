// get the input file
import fs from 'fs';
import path from 'path';

const parse = (path_to_input: string) => {
    // input is a simple list of numbers
    const input_file = fs.readFileSync(path.resolve(__dirname, path_to_input), 'utf-8');
    return input_file.split(/\r?\n/).map((i) => parseInt(i));
}

export {
    parse,
}
