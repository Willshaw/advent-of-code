import { Password } from "./Password";

// sled validation rules, 1-3 a: abcd means there must be 1-3 'a' in the password
const sled = (passwords_to_process: Password[]) => {
    return passwords_to_process.filter((password, i) => {
        const regex = new RegExp(password.character, 'g');
        const occurrences_of_character = password.value.match(regex);
        const count_character = occurrences_of_character ? occurrences_of_character.length : 0;
        return count_character >= password.limits.min
            && count_character <= password.limits.max;
    });
};

/**
 * toboggan validation rules, 1-3 a: abcd means there must be 'a'
 * at EITHER position 1 or 3
 * but NOT AT BOTH
 */
const toboggan = (passwords_to_process: Password[]) => {
    return passwords_to_process.filter((password, i) => {
        // get the characters at the specified positions
        const password_as_array = password.value.split('');
        console.log(password_as_array, password);
        const position_1_valid = password_as_array[password.limits.min - 1] === password.character;
        const position_2_valid = password_as_array[password.limits.max - 1] === password.character;
        return position_1_valid !== position_2_valid;
    });
};

export {
    sled,
    toboggan,
}