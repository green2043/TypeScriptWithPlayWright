   // Day 7 - Parameters: optional, default, rest
   // Run: npx tsx Day7_functions/parameters.ts
   // WHAT IS A PARAMETER? A named input of a function (in the definition).
   // WHAT IS AN ARGUMENT? The real value you give when you call the function.
   //   Optional  = can be skipped (name?: type). Its value is undefined if skipped.
   //   Default   = has a backup value (name = value) if skipped.
   //   Rest      = collects extra arguments into an array (...name).
   export {};

  // ---- Easy ----
  function greet(name: string, greeting: string = "Hello"): string { // greeting has a default
    return `${greeting}, ${name}!`;
  }
  console.log(greet("Sam")); // "Hello, Sam!"
  console.log(greet("Sam", "Hi")); // "Hi, Sam!"

  function info(name: string, age?: number): string { // age is optional
    return age === undefined ? name : `${name} (${age})`;
  }
  console.log(info("Ann"), info("Ann", 25));

  // ---- Medium ----
  function total(...nums: number[]): number { // rest: gathers all arguments into an array
    return nums.reduce((sum, n) => sum + n, 0);
  }
  console.log(total(), total(1), total(1, 2, 3, 4)); // 0 1 10

  // Rules: optional parameters come AFTER required ones; the rest parameter must be LAST
  // function bad(a?: number, b: number) {} // Error: a required parameter cannot follow an optional one

  // Default values can be any expression
  const logTime = (msg: string, time: number = Date.now()): string => `${msg}@${typeof time}`;
 console.log(logTime("start"));

  // ---- Tricky ----
  // A default value is used only when the argument is undefined (not for null, 0 or "")
  const show = (n: number = 10): number => n;
  console.log(show(undefined), show(0)); // 10 0

  // Optional vs default: with a default, TypeScript already treats it as optional
  const f = (a: number, b: number = 5): number => a + b;
  console.log(f(1), f(1, 2)); // 6 3

  // Default parameter can use an earlier parameter
  const area = (w: number, h: number = w): number => w * h; // h = w, so it makes a square
  console.log(area(4), area(4, 2)); // 16 8

  // ---- Difficult ----
  // EXAMPLE 1: Rest parameter with a first required parameter
  // Step 1: `label` is the first argument.
  // Step 2: everything after it goes into `values`.
  const joinAll = (label: string, ...values: number[]): string => `${label}: ${values.join(", ")}`;
  console.log(joinAll("scores", 90, 80, 70)); // scores: 90, 80, 70

  // EXAMPLE 2: Spread = the opposite of rest. It opens an array into separate arguments.
  // Step 1: Math.max wants separate numbers: Math.max(1, 5, 3).
  // Step 2: `...list` opens the array into separate numbers.
  const list: number[] = [1, 5, 3];
  console.log(Math.max(...list)); // 5

  // EXAMPLE 3: Pass one object instead of many parameters (named options)
  // Step 1: the parameter is an object with a type.
  // Step 2: destructuring { url, retries = 3 } pulls the values out and gives retries a default.
  // Step 3: the caller uses names, so the order does not matter.
  type Options = { url: string; retries?: number; headless?: boolean };
  const open = ({ url, retries = 3, headless = true }: Options): string =>
    `${url} retries=${retries} headless=${headless}`;
  console.log(open({ url: "https://x.com" }));
  console.log(open({ headless: false, url: "https://google.com", retries: 1 }));

  // EXAMPLE 4: A tuple as a rest parameter (fixed types per position)
  // Step 1: [string, number] means: first a string, then a number.
  const pair = (...args: [string, number]): string => `${args[0]}=${args[1]}`;
  console.log(pair("age", 30));
  // pair("age"); // Error: the number is missing
