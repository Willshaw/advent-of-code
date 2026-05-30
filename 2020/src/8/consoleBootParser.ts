// get the input file
import fs from 'fs';
import path from 'path';

import { Command } from './interfaces';

const parse = (path_to_boot_commands: string) => {
    // read boarding passes and convert to an array of arrays
    const commands_file = fs.readFileSync(path.resolve(__dirname, path_to_boot_commands), 'utf-8');
    // convert input file into command type and value e.g. "acc +4" becomes {type:'acc',value:4}
    const commands: Command[] = commands_file.split(/\r?\n/).map((command) => {
        const arr_command = command.split(' ');
        const int_value = parseInt(arr_command[1].replace(/[^0-9]/g, ''));
        return {
            type: arr_command[0],
            value: arr_command[1].charAt(0) === '+' ? int_value : 0 - int_value,
        };
    });

    // skip 0 indexing
    commands.unshift(commands[0]);

    return commands;
}

export {
    parse,
}
