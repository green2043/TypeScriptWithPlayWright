   // Day 6 - for...of and for...in
   // Run: npx tsx Day6_loops/for-of-for-in.ts
   // WHAT IS for...of? Gives you each VALUE (works on arrays, strings, Map, Set).
   // WHAT IS for...in? Gives you each KEY (property names of an object, or indexes of an array).
   // Easy way to remember: of = values, in = keys.
   export {};

   // ---- Easy ----
   const browsers: string[] = ["chrome", "firefox", "webkit"];
  for (const b of browsers) console.log("of:", b); // values: chrome, firefox, webkit
  for (const i in browsers) console.log("in:", i); // keys: "0", "1", "2" (note: they are strings)

  for (const ch of "abc") console.log(ch); // for...of also works on strings, letter by letter

  // ---- Medium ----
  const user = { name: "Sam", age: 30 };
  for (const key in user) console.log(key, "=", user[key as keyof typeof user]); // key and value of an object
  // for (const v of user) {} // Error: a plain object is not iterable, use for...in or Object.entries

  for (const [index, item] of browsers.entries()) console.log(index, item); // entries() gives index and value together
  for (const [key, value] of Object.entries(user)) console.log(key, value); // Object.entries gives [key, value] pairs

  // ---- Tricky ----
  const arr: number[] = [10, 20];
  for (const i in arr) console.log(typeof i); // "string", not number! (use for...of or a normal for loop for indexes)

  // for...in also visits inherited properties; for...of does not
  class Animal { legs = 4; }
  const dog = new Animal();
  for (const k in dog) console.log("prop:", k); // legs

  // const works in these loops because a new variable is made in every round
  for (const n of [1, 2, 3]) console.log(n * 2);

  // ---- Difficult ----
  // EXAMPLE 1: Map and Set work with for...of
  // Step 1: a Map stores key-value pairs. for...of gives [key, value] each round.
  // Step 2: a Set stores unique values (no duplicates).
  const stock = new Map<string, number>([["pen", 5], ["book", 2]]);
  for (const [name, qty] of stock) console.log(name, qty);
  const unique = new Set<number>([1, 2, 2, 3, 3]);
  for (const n of unique) console.log("unique:", n); // 1, 2, 3

  // EXAMPLE 2: Count how many times each letter appears
  // Step 1: make an empty object to keep the counts.
  // Step 2: for each letter, add 1 to its count (start from 0 if it is new).
  const counts: Record<string, number> = {};
  for (const ch of "banana") counts[ch] = (counts[ch] ?? 0) + 1;
  console.log(counts); // { b: 1, a: 3, n: 2 }

  // EXAMPLE 3: Your own loopable object (a generator)
  // Step 1: function* makes a "generator". It can give values one at a time using yield.
  // Step 2: for...of asks the generator for the next value in each round.
  function* countTo(max: number): Generator<number> {
    for (let i = 1; i <= max; i++) yield i;
  }
  for (const v of countTo(3)) console.log("generated:", v);

  // EXAMPLE 4: Loop over an object in a type-safe way
  // Step 1: Object.keys gives string[] so TypeScript does not know the exact keys.
  // Step 2: `as (keyof typeof user)[]` tells TypeScript: "these are real keys of user".
  for (const k of Object.keys(user) as (keyof typeof user)[]) console.log(k, user[k]);

