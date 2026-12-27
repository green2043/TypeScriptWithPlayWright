   // Day 7 - Return types: void, never, tuple, object, union
   // Run: npx tsx Day7_functions/return-types.ts
   // WHAT IS A RETURN TYPE? The type of the value a function gives back. Written after ( ): function f(): number
   //   void  = the function returns nothing useful.
   //   never = the function never finishes normally (it throws an error or loops forever).
   export {};

   // ---- Easy ----
   const add = (a: number, b: number): number => a + b; // returns a number
  const upper = (s: string): string => s.toUpperCase(); // returns a string
  const isAdult = (age: number): boolean => age >= 18; // returns true or false
  const logIt = (msg: string): void => console.log(msg); // returns nothing
  console.log(add(1, 2), upper("a"), isAdult(20));
  logIt("void example");

  // ---- Medium ----
  const first = (arr: number[]): number | undefined => arr[0]; // union: a number OR undefined (empty array)
  console.log(first([5, 6]), first([]));

  const fail = (msg: string): never => { throw new Error(msg); }; // never: always throws
  try { fail("boom"); } catch (e) { console.log((e as Error).message); }

  // Return an array of numbers
  const range = (n: number): number[] => Array.from({ length: n }, (_, i) => i + 1);
  console.log(range(4)); // [1,2,3,4]

  // ---- Tricky ----
  // If you do not write the return type, TypeScript works it out from the code (inference)
  const half = (n: number) => n / 2; // inferred: number
  const label = (n: number) => (n > 0 ? "positive" : n < 0 ? "negative" : "zero"); // inferred: "positive" | "negative"
  console.log(half(5), label(-2));

  // A function that sometimes returns nothing must say so
  const findUser = (id: number): string | null => (id === 1 ? "Sam" : null);
  console.log(findUser(1), findUser(2));

  // Not every path returns a value -> error with a non-void return type
  // const bad = (n: number): number => { if (n > 0) return n; }; // Error: not all code paths return a value

  // ---- Difficult ----
  // EXAMPLE 1: Return many values using a tuple
  // Step 1: [number, number] means: two numbers in a fixed order.
  // Step 2: the caller opens it with destructuring: const [min, max] = ...
  const minMax = (arr: number[]): [number, number] => [Math.min(...arr), Math.max(...arr)];
  const [min, max] = minMax([3, 1, 9]);
  console.log(min, max); // 1 9

  // EXAMPLE 2: Return many values using an object (names are clearer than positions)
  const stats = (arr: number[]): { sum: number; avg: number } => {
    const sum = arr.reduce((t, n) => t + n, 0);
    return { sum, avg: sum / arr.length };
  };
  const { sum, avg } = stats([2, 4, 6]);
  console.log(sum, avg); // 12 4

  // EXAMPLE 3: Return a result or an error (a safe way, no throwing)
  // Step 1: the result is a union of two object shapes.
  // Step 2: the field `ok` tells which shape we got. TypeScript understands this check.
  type Result = { ok: true; value: number } | { ok: false; error: string };
  const divide = (a: number, b: number): Result =>
    b === 0 ? { ok: false, error: "cannot divide by zero" } : { ok: true, value: a / b };
  const r = divide(10, 0);
  console.log(r.ok ? r.value : r.error); // cannot divide by zero

  // EXAMPLE 4: Async functions always return a Promise
  // Step 1: `async` makes the function return a Promise (a value that arrives later).
  // Step 2: Promise<number> means: "later you will get a number".
  // Step 3: `await` waits for it.
  const getNumber = async (): Promise<number> => 42;
  getNumber().then((n) => console.log("async result:", n));

  // EXAMPLE 5: void is not the same as undefined for callbacks
  // A callback typed as returning void may still return a value. The value is just ignored.
  const run = (cb: () => void): void => { cb(); };
  run(() => 123); // allowed
