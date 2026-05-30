// import { Password } from './Password';
// import passwords from './passwords'
// import { sled, toboggan } from './validations';

// console.log(`There are ${passwords.length} passwords to validate`);

// map passwords to split up their rules etc
// const passwords_to_process: Password[] = passwords.map((item) => {
//     // example format '1-8 n: dpwpmhknmnlglhjtrbpx'
//     const arr_parts = item.split(' ');
//     const password_to_process = {
//         limits: {
//             min: parseInt(arr_parts[0].split('-')[0]),
//             max: parseInt(arr_parts[0].split('-')[1]),
//         },
//         character: arr_parts[1].replace(/:/, ''),
//         value: arr_parts[2],
//     };

//     return password_to_process;
// });

// // filter passwords to those that match the rules
// const sled_passwords = sled(passwords_to_process);
// const toboggan_passwords = toboggan(passwords_to_process);

// console.log(`There are ${sled_passwords.length} valid sled passwords`);
// console.log(`There are ${toboggan_passwords.length} valid toboggan passwords`);

const run_2 = () => {
    console.log('solution 2 is doing the running');
}

export {
    run_2,
}
