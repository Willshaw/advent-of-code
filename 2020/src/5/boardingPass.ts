// 0 indexed max columns, e.g. 128 so right as 127
const max_rows = 127;
const max_columns = 7;
// multiplier is not 0 indexed
const id_multiplier = (max_columns + 1);

// e.g. in a 10 char string, 0-6 is row (first 7) and 7-9 is column (last 3)
const row_length = 7;
const column_length = 3;

// take array of row charcters (F and B) and work out which row it represents
// F = front half, 127 -> 0-63; 9 -> 0-4;
// R = rear half, 127 -> 64-127; 9-> 5-9;
const getRow = (pass: String) => {
    let row_min = 0;
    let row_max = max_rows;

    const row_chars = pass.substring(0, row_length);

    if (row_chars.length !== row_length) {
        throw 'Row length wrong';
    }

    row_chars.split('').forEach((char: string, index: number) => {
        const mid_point = (row_max + row_min) / 2
        if (char === 'F') {
            row_max = Math.floor(mid_point);
        } else {
            row_min = Math.round(mid_point);
        }
    });

    return row_max;
};

// take array of column charcters (L and R) and work out which column it represents
// same as rows but L is left, R is right, but it's still first/2nd half of array
const getColumn = (pass: String) => {
    let column_min = 0;
    let column_max = max_columns;

    const column_chars = pass.substring(row_length, row_length + column_length);

    if (column_chars.length !== column_length) {
        throw 'Column length wrong';
    }

    column_chars.split('').forEach((char: string, index: number) => {
        const mid_point = (column_max + column_min) / 2
        if (char === 'L') {
            column_max = Math.floor(mid_point);
        } else {
            column_min = Math.round(mid_point);
        }
    });

    return column_max;
};

const getId = (row: number, column: number) => {
    return (row * id_multiplier) + column;
}

const getData = (pass: String) => {
    const row = getRow(pass);
    const column = getColumn(pass);
    const id = getId(row, column);
    return {
        row,
        column,
        id,
    }
}

export {
    getRow,
    getColumn,
    getId,
    getData,
}