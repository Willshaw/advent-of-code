// import readline from "readline";
// import * as fs from "fs/promises"; // Use 'fs/promises' for async operations
// import * as path from "path";

// const solutions: (() => void)[] = [];
// const provided_solution = parseInt(process.argv[2]);

// const SOLUTIONS_DIR = path.join(process.cwd(), ".") + "/src";
// const entries = await fs.readdir(SOLUTIONS_DIR, { withFileTypes: true });

// const solutionDirs = entries
//   .filter((entry) => entry.isDirectory() && /^\d+$/.test(entry.name))
//   .sort((a, b) => parseInt(a.name) - parseInt(b.name)); // Sort them numerically

// for (const dir of solutionDirs) {
//   const modulePath = `./${dir.name}/index.ts`;
//   const module = await import(modulePath);

//   if (typeof module.run === "function") {
//     solutions.push(module.run);
//   }
// }

// const checkValidSolution = (i: number) => {
//   return i <= solutions.length && i > 0;
// };

// const runSolution = (solution: number) => {
//   if (!checkValidSolution(solution)) {
//     console.log(`!! ${solution} is not a valid solution !!`);
//     askForSolution();
//   } else {
//     console.log(`\n>> Running solution ${solution}\n`);
//     solutions[solution - 1]();
//     process.exit();
//   }
// };

// const askForSolution = () => {
//   const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout,
//   });

//   rl.question(
//     `Choose solution (1 -> ${solutions.length}): `,
//     (solution: string) => {
//       // validate index
//       rl.close();
//       const num_solution = parseInt(solution);

//       if (!checkValidSolution(num_solution)) {
//         console.log("!! please choose a valid solution !!");
//         askForSolution();
//       }
//       runSolution(num_solution);
//     }
//   );
// };

console.log("ADVENT OF CODE 2026");

// if (!provided_solution || typeof provided_solution !== "number") {
//   askForSolution();
// } else {
//   runSolution(provided_solution);
// }
