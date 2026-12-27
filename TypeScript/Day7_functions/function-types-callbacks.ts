   // Day 7 - Function types and callbacks
   // Run: npx tsx Day7_functions/function-types-callbacks.ts
   // WHAT IS A FUNCTION TYPE? A type that describes a function: (parameters) => returnType
   //   Example: type MathOp = (x: number, y: number) => number
   // WHAT IS A CALLBACK? A function you give to another function, so it can call it later.
   export {};

   // ---- Easy ----
   type MathOp = (x: number, y: number) => number; // a function type with a name
  const add: MathOp = (x, y) => x + y; // x and y are typed automatically from MathOp
  const subtract: MathOp = (x, y) => x - y;
  console.log(add(5, 3), subtract(5, 3));

  // ---- Medium ----
  // A function that takes another function
  const calc = (x: number, y: number, op: MathOp): number => op(x, y); // op is the callback
  console.log(calc(9, 4, add), calc(9, 4, subtract));
  console.log(calc(2, 3, (a, b) => a * b)); // pass an arrow function directly

  // Callback with no result
  const repeat = (times: number, action: (i: number) => void): void => {
    for (let i = 0; i < times; i++) action(i);
  };
  repeat(3, (i) => console.log("run", i));

 // ---- Tricky ----
  // The callback may have FEWER parameters than the type says, but not more
  const nums: number[] = [1, 2, 3];
  nums.forEach((n) => console.log(n)); // ignoring index and array is fine
  // const bad: MathOp = (a, b, c) => a; // Error: too many parameters

  // Optional callback
  const doWork = (cb?: () => void): void => { cb?.(); }; // cb?.() calls it only if it exists
  doWork();
  doWork(() => console.log("callback called"));

  // Different ways to write the same function type
  type A = (n: number) => string; // short form
  type B = { (n: number): string }; // object form (call signature)
  const toText: A = (n) => `#${n}`;
  const toText2: B = toText;
  console.log(toText(1), toText2(2));

  // ---- Difficult ----
  // EXAMPLE 1: Write your own map function
  // Step 1: it takes an array and a callback.
 // Step 2: it calls the callback for each item and collects the results.
  const myMap = (arr: number[], fn: (n: number) => number): number[] => {
    const out: number[] = [];
    for (const n of arr) out.push(fn(n));
    return out;
  };
  console.log(myMap([1, 2, 3], (n) => n * 10)); // [10,20,30]

  // EXAMPLE 2: Generics (a function that works with ANY type)
  // Step 1: <T> is a placeholder for a type, chosen when you call the function.
  // Step 2: the input is T and the output is also T, so the type is kept.
  const identity = <T>(value: T): T => value;
  console.log(identity<number>(5), identity("text")); // TypeScript works out T itself in the second call

  // EXAMPLE 3: Generic map with two types
  // Step 1: T = type of the items going in, U = type of the items coming out.
  // Step 2: the callback changes T into U.
  const map2 = <T, U>(arr: T[], fn: (item: T) => U): U[] => arr.map(fn);
  console.log(map2([1, 2, 3], (n) => `item${n}`)); // string[]

  // EXAMPLE 4: Higher-order function (a function that returns a function)
  // Step 1: withLog takes a function and returns a new one.
  // Step 2: the new function prints a message and then runs the original.
  const withLog = <A extends unknown[], R>(fn: (...args: A) => R) =>
    (...args: A): R => {
     console.log("calling with", args);
      return fn(...args);
    };
  const loggedAdd = withLog(add);
  console.log(loggedAdd(2, 3));

  // EXAMPLE 5: Callback that runs later (async)
  // Step 1: setTimeout takes a callback and runs it after the delay.
  setTimeout(() => console.log("runs later, after 10 ms"), 10);
  console.log("this prints first");

