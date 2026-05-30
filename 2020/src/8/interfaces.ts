// export enum CommandType {
//     acc,
//     jmp,
//     mop,
// }

export interface Command {
    type: string,
    value: number,
}

export interface Detail {
    success: boolean,
    executed_commands: number[],
    accumalator: number,
}