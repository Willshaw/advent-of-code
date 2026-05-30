import { parse } from './consoleBootParser';
import { execute, findInfiniteLoop, findInstructionToCorrect } from './consoleBoot';

const run_8 = () => {
    // read console boot system
    const commands = parse('../../input/8.txt');
    // find infinite loop in commands
    const loop_point = findInfiniteLoop(commands);

    console.log(
        'after',
        loop_point.executed_commands.length,
        'commands an infinite loop occoured,\nthe accumalator got to',
        loop_point.accumalator,
        '\n'
    );

    const correction = findInstructionToCorrect(commands);

    console.log(
        'The command that needed correcting was',
        correction.index,
        'and changed',
        commands[correction.index],
        'to',
        correction.command,
        '\n',
        'The accumalator got to',
        correction.detail.accumalator,
        '\n'
    );
}

export {
    run_8,
}
