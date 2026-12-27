  // Day 1 - Hello TypeScript: what it is, first program, how it runs
  // Run: npx tsx Day1_getting-started/hello-typescript.ts
  // WHAT IS TYPESCRIPT? JavaScript + types. It was made by Microsoft.
  //   You write .ts files. A tool turns them into plain .js files. Browsers and Node run the .js.
  // WHY USE IT? It finds mistakes BEFORE you run the code, gives better auto-complete, and makes big projects safer.
  // Every valid JavaScript file is also valid TypeScript.
  export {};

  // ---- Easy ----
 console.log("Hello, TypeScript!"); // console.log prints a message in the terminal

 const greeting: string = "Hello, Playwright!"; // `: string` is a type annotation
 console.log(greeting);

 const add = (a: number, b: number): number => a + b; // types on inputs and output
 console.log("Sum:", add(2, 3));

 // ---- Medium ----
 // TypeScript catches mistakes while you type (red line in VS Code):
 // add("2", 3); // Error: Argument of type 'string' is not assignable to parameter of type 'number'
 // greeting = "x"; // Error: Cannot assign to 'greeting' because it is a constant
 // console.log(grettings); // Error: Cannot find name 'grettings' (a spelling mistake)

 // Types are removed when compiled. The .js file has no types:
 //   const add = (a, b) => a + b;

 // Run a .ts file in three ways:
 //   1) npx tsx file.ts          -> runs directly (what we use for practice)
 //   2) npx tsc file.ts          -> makes file.js, then run: node file.js
 //   3) Playwright runs .ts test files by itself (no manual compile)

 // ---- Tricky ----
 // TypeScript checks types only while compiling. At runtime there are no types.
 // So data from outside (API, JSON, user input) is NOT checked automatically.
 const fromApi: any = JSON.parse('{"age":"thirty"}'); // really a string, but typed as any
 const age: number = fromApi.age; // TypeScript allows it, because any turns checking off
 console.log(typeof age); // "string" -> the type was wrong, and nothing warned us

 // A compile error does not always stop the output: tsc still writes the .js file by default.
 // (Use "noEmitOnError": true in tsconfig.json to stop that.)

 // ---- Difficult ----
 // EXAMPLE 1: See what the compiler does with your code
 // Step 1: the code below uses a type and a modern arrow function.
 // Step 2: run `npx tsc --target ES5 --noEmit false Day1_getting-started/hello-typescript.ts --outDir temp-out`.
 // Step 3: open the .js file. The types are gone, and the arrow function can become a normal function.
 // TypeScript also lets you write new JavaScript features and turns them into older code for old browsers.

 // EXAMPLE 2: Types help auto-complete
 // Step 1: type `user.` in VS Code and a list of the properties appears.
 // Step 2: this only works because TypeScript knows the shape of `user`.
 const user: { name: string; age: number } = { name: "Sam", age: 30 };
 console.log(user.name.toUpperCase());

 // EXAMPLE 3: Type safety in a bigger example (a function used in many places)
 // If you change a function's parameters, TypeScript shows an error in EVERY place that calls it wrongly.
 // This is why TypeScript is liked in big projects and in Playwright test frameworks.
 type Credentials = { username: string; password: string };
 const login = (c: Credentials): string => `logging in ${c.username}`;
 console.log(login({ username: "admin", password: "secret" }));
 // login({ username: "admin" }); // Error: Property 'password' is missing
