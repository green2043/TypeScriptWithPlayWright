  // Day 1 - Environment setup and compiler commands (tsc, tsx, node, npm)
  // Run: npx tsx Day1_getting-started/setup-and-compiler-commands.ts
  // This file is mostly notes. The code at the bottom checks your setup.

  // WHAT YOU NEED
  //   1) Node.js       -> runs JavaScript outside the browser. Gives you `node` and `npm`.
  //   2) TypeScript    -> the compiler `tsc` (turns .ts into .js).
  //   3) VS Code       -> the editor.
  //   4) tsx           -> runs a .ts file directly (we use it for practice).

 // INSTALL / CHECK (type these in the terminal)
 //   node -v                  -> shows the Node version
 //   npm -v                   -> shows the npm version
 //   npm init -y              -> creates package.json (project settings)
 //   npm i -D typescript      -> installs TypeScript for THIS project
 //   npm i -g typescript      -> installs TypeScript for the whole computer
 //   npm i -D tsx @types/node -> run .ts directly + types for Node (console, process...)
 //   npx tsc -v               -> shows the TypeScript version of this project
 //   tsc --init               -> creates tsconfig.json (compiler settings)

 // COMPILE AND RUN
 //   npx tsc file.ts              -> makes file.js next to it
 //   node file.js                 -> runs the JavaScript
 //   npx tsx file.ts              -> compile + run in one step (no .js file)
 //   npx tsc                      -> compiles the whole project using tsconfig.json
 //   npx tsc --noEmit             -> only checks for errors, writes nothing
 //   npx tsc -w   (or --watch)    -> compiles again every time you save
 //   npx tsc file.ts --target ES2020 -> choose which JavaScript version to produce

 // WHAT IS npx? It runs a tool that is installed in this project's node_modules (no global install needed).
 // WHAT IS package.json? The list of your project's packages and scripts.
 // WHAT IS node_modules? The folder where installed packages go. Never edit it. Do not upload it to Git.
 // WHAT IS tsconfig.json? Settings for the compiler. See tsconfig-options.ts in this folder.

 // npm SCRIPTS: in package.json you can add  "scripts": { "check": "tsc --noEmit" }  and run it with  npm run check

 // COMMON PROBLEMS
 //   "tsc is not recognized"      -> TypeScript is not installed globally. Use `npx tsc` instead.
 //   "Cannot find name 'console'" -> run `npm i -D @types/node`.
 //   Red lines in VS Code         -> check the VS Code TypeScript version: Ctrl+Shift+P > "TypeScript: Select TypeScript Version
 export {};

 // ---- Easy ----
 console.log("Node version:", process.version); // `process` is a Node object (needs @types/node)
 console.log("Platform:", process.platform); // win32, linux or darwin

 // ---- Medium ----
 console.log("Current folder:", process.cwd()); // the folder where you ran the command
 console.log("File name:", __filename.split(/[\\/]/).pop()); // this file's name

 // ---- Tricky ----
 // Command line arguments: run `npx tsx file.ts hello 5` and read them here
 const args: string[] = process.argv.slice(2); // the first two items are node and the file path
 console.log("Arguments:", args); // [] when you give none

 // ---- Difficult ----
 // EXAMPLE 1: Read an environment variable safely
 // Step 1: process.env.NAME is string | undefined (it may not exist).
 // Step 2: use ?? to give a backup value.
 // Playwright projects often use this to choose the test environment (qa, prod).
 const env: string = process.env.TEST_ENV ?? "qa";
 console.log("Environment:", env);
 // Set it for one run in PowerShell:  $env:TEST_ENV="prod"; npx tsx Day1_getting-started/setup-and-compiler-commands.ts

 // EXAMPLE 2: Check if TypeScript is installed by reading its version from node_modules
 // Step 1: require loads a package. Step 2: ts.version is a string like "7.1.2".
 try {
   // eslint-disable-next-line @typescript-eslint/no-require-imports
   const ts = require("typescript") as { version: string };
   console.log("TypeScript version:", ts.version);
 } catch {
   console.log("TypeScript is not installed in this project");
 }
