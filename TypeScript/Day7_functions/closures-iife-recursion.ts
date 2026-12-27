   // Day 7 - Closures, IIFE and recursion
   // Run: npx tsx Day7_functions/closures-iife-recursion.ts
   // WHAT IS A CLOSURE? A function that remembers the variables from the place where it was created,
   //   even after that outer function has finished.
   // WHAT IS AN IIFE? "Immediately Invoked Function Expression": a function that runs right where you write it.
   // WHAT IS RECURSION? A function that calls itself. It needs a stopping rule (base case), or it never ends.
   export {};

   // ---- Easy ----
  (function () { console.log("IIFE runs immediately"); })(); // ( function ) then () to run it now
  (() => console.log("arrow IIFE"))();

  const factorial = (n: number): number => (n <= 1 ? 1 : n * factorial(n - 1)); // base case: n <= 1
  console.log(factorial(5)); // 120

  // ---- Medium ----
  const makeCounter = () => {
    let count: number = 0; // private variable, only the inner function can see it
    return () => ++count; // the inner function remembers count
  };
  const counter = makeCounter();
  console.log(counter(), counter(), counter()); // 1 2 3

  const sumTo = (n: number): number => (n === 0 ? 0 : n + sumTo(n - 1)); // 3 + 2 + 1 + 0
  console.log(sumTo(4)); // 10

  // ---- Tricky ----
  // Each call to makeCounter creates a NEW private count
  const a = makeCounter();
  const b = makeCounter();
  console.log(a(), a(), b()); // 1 2 1

  // Recursion without a base case never stops (stack overflow error)
  // const forever = (n: number): number => forever(n + 1); // do not run this

  // Recursion has a limit (about 10,000 calls). A loop is better for very large numbers.
  const sumLoop = (n: number): number => { let s = 0; for (let i = 1; i <= n; i++) s += i; return s; };
  console.log(sumLoop(100000));

  // ---- Difficult ----
  // EXAMPLE 1: Closure that keeps a secret (like a bank account)
  // Step 1: `balance` lives inside createAccount. Outside code cannot touch it directly.
  // Step 2: the returned functions are the only way to read or change it.
  const createAccount = (start: number) => {
    let balance: number = start;
    return {
      deposit: (n: number): number => (balance += n),
      withdraw: (n: number): number => (balance -= n),
      get: (): number => balance,
    };
  };
  const acc = createAccount(100);
  acc.deposit(50);
  acc.withdraw(30);
  console.log(acc.get()); // 120

  // EXAMPLE 2: Fibonacci with recursion and a cache (memoization)
  // Step 1: plain recursion repeats the same work many times (very slow).
  // Step 2: a Map remembers answers we already calculated. This is a closure again.
  const memoFib = (() => {
    const cache = new Map<number, number>();
    const fib = (n: number): number => {
      if (n <= 1) return n; // base case
      if (cache.has(n)) return cache.get(n)!; // use the saved answer
      const result = fib(n - 1) + fib(n - 2);
      cache.set(n, result); // save the answer for next time
      return result;
    };
    return fib;
  })();
  console.log(memoFib(40)); // 102334155 (fast because of the cache)

  // EXAMPLE 3: Recursion on nested data (flatten a nested array)
  // Step 1: go through each item.
  // Step 2: if the item is an array, call flatten again on it. If not, keep it.
  type Nested = number | Nested[];
  const flatten = (arr: Nested[]): number[] =>
    arr.reduce<number[]>((out, item) => out.concat(Array.isArray(item) ? flatten(item) : item), []);
  console.log(flatten([1, [2, [3, [4]]], 5])); // [1,2,3,4,5]

  // EXAMPLE 4: Function that runs only once (closure with a flag)
  // Step 1: `done` remembers if we already ran.
  // Step 2: the second call returns the first result.
  const once = <T>(fn: () => T): (() => T) => {
    let done = false;
    let result: T;
    return () => {
      if (!done) { result = fn(); done = true; }
      return result;
    };
  };
  const init = once(() => { console.log("initialising..."); return 7; });
  console.log(init(), init()); // "initialising..." printed only once

  // EXAMPLE 5: Debounce idea (wait before running) - closure holds the timer
  const debounce = (fn: () => void, ms: number) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    return () => { clearTimeout(timer); timer = setTimeout(fn, ms); }; // each call restarts the timer
  };
 const save = debounce(() => console.log("saved once"), 20);
 save(); save(); save(); // only one "saved once" is printed

