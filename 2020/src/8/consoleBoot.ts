import { Command, Detail } from './interfaces';

const execute = (current_command: Command, current_command_index: number, current_accumalator: number) => {

    // defaults, no change to acc or command index
    const execution = {
        accumalator: current_accumalator,
        command_index: current_command_index + 1,
    }

    // for acc or jmp, adjust appropriate property, otherwise skip
    switch (current_command.type) {
        case 'acc':
            execution['accumalator'] += current_command.value;
            break;
        case 'jmp':
            execution['command_index'] = current_command_index += current_command.value;
            break;
    }

    return execution;
}

const findInfiniteLoop = (commands: Command[]) => {
    // we must have commands!
    if (commands.length === 0) {
        throw '!! No comands loaded !!';
    }

    // find infinite loop beginning
    const commands_run = [];
    let accumalator = 0;
    let command_index = 1;
    let loop_found = false;
    let executed_commands: number[] = [];
    let max_commands = 1000;

    while (!loop_found) {
        // check if the command has been executed
        if (executed_commands.includes(command_index)) {
            break;
        }
        // if not, we can run it
        executed_commands.push(command_index);

        // if this is the last command, we don't need to do anything
        if (command_index > commands.length - 1) {
            return {
                success: true,
                executed_commands,
                accumalator,
            }
        }

        const next = execute(commands[command_index], command_index, accumalator);
        accumalator = next.accumalator;
        command_index = next.command_index;
        if (executed_commands.length >= max_commands) {
            throw `!! loop protection!, exceeded ${max_commands} !!`;
        }
    }

    return {
        success: false,
        executed_commands,
        accumalator
    }
}

const findInstructionToCorrect = (commands: Command[]) => {
    // default correction structure
    let correction = {
        detail: {
            accumalator: 0,
        },
        command: {},
        index: 0,
    };

    // loop all commands, skip acc, modify nop/jmp
    commands.every((c, i) => {
        // acc wont need changing
        if (c.type === 'acc') {
            return true;
        }
        // store the original type, so we can reset it after the test
        const original_type = c.type;
        c.type = original_type === 'jmp' ? 'nop' : 'jmp';
        const detail = findInfiniteLoop(commands);

        // if the program ran, we know the corrected command and can exit
        if (detail.success) {
            correction = {
                detail: detail,
                command: { ...c },
                index: i,
            }
            // still need to restore original type to avoid mutation
            c.type = original_type;
            return false;
        }
        // restore command before moving on
        c.type = original_type;
        return true;
    });

    return correction;
}

export {
    execute,
    findInfiniteLoop,
    findInstructionToCorrect,
}
