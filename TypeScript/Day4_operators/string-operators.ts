   // Day 4 - String operators: + concatenation, template literals, spread
   // Run: npx tsx Day4_operators/string-operators.ts
   export {};

   // ---- Easy ----
   const first: string = "Type";
   const second: string = "Script";
   console.log(first + second); // + joins strings -> "TypeScript"
   console.log(first + " " + second); // add a space manually
  console.log(`${first} ${second}`); // template literal with ${} is cleaner

  // ---- Medium ----
  let s: string = "Hello";
  s += " World"; // += appends to the string
  console.log(s);
  console.log("Total: " + 10 + 3); // left to right, becomes a string -> "Total: 103"
  console.log("Total: " + (10 + 3)); // parentheses first -> "Total: 13"
  console.log(`Sum = ${10 + 3}`); // expressions are allowed inside ${}

  // ---- Tricky ----
  console.log(1 + 2 + "3"); // numbers add first, then concatenate -> "33"
  console.log("1" + 2 + 3); // string from the start -> "123"
  console.log(`line1
  line2`); // template literals support multi-line strings
  console.log(("5" as any) * 2); // other arithmetic operators convert strings to numbers -> 10
  console.log(+"42" + 1, Number("42") + 1); // unary + converts string to number

  // ---- Difficult ----
  // EXAMPLE 1: The spread operator "..." opens up a string, array or object into pieces.
  // [..."abc"] opens the string into letters: ["a","b","c"].
  console.log([..."abc"]); // ["a","b","c"]
  // EXAMPLE 2: Join arrays and objects with spread.
  // [...a, ...b] puts all items of a, then all items of b, in a new array.
  // For objects, keys that come later win. Here y: 20 replaces y: 2.
  const a = [1, 2];
  const b = [3, 4];
  console.log([...a, ...b]); // [1,2,3,4]
  const base = { x: 1, y: 2 };
  console.log({ ...base, y: 20, z: 3 }); // later keys override -> { x:1, y:20, z:3 }

  // EXAMPLE 3: Tagged template = a function name placed right before a backtick string.
 // The function gets the text pieces ("parts") and the ${} values ("vals") separately.
  // For tag`a${1}b${2}c`: parts = ["a","b","c"], vals = [1, 2].
  // Step 1: add "a" and [1]. Step 2: add "b" and [2]. Step 3: add "c" (no value left).
  // So it prints: a[1]b[2]c
  const tag = (parts: TemplateStringsArray, ...vals: number[]): string =>
    parts.reduce((acc, p, i) => acc + p + (vals[i] !== undefined ? `[${vals[i]}]` : ""), "");
  console.log(tag`a${1}b${2}c`); // a[1]b[2]c

  // EXAMPLE 4: join puts a glue text between all items of an array.
  // It is cleaner than adding with += many times. It prints: a-b-c
  console.log(["a", "b", "c"].join("-")); // "a-b-c"

