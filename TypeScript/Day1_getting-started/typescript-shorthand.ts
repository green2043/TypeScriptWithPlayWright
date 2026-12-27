   // Day 1 - TypeScript shorthand (shortcuts in the code itself)
   // Run: npx tsx Day1_getting-started/typescript-shorthand.ts
   // These are short ways to write common code. You will see them a lot in Playwright tests.
   export {};

   // ---- Easy ----
   // 1) Type inference: no need to write a type when the value shows it
   let city = "Pune"; // string
   const year = 2026; // number
  console.log(city, year);

  // 2) Template literal instead of + for text
  const name1: string = "Sam";
  console.log(`Hello ${name1}, year ${year}`); // use backticks and ${ }

  // 3) Arrow function with one expression: no { } and no return
  const double = (n: number): number => n * 2;
  console.log(double(4));

  // 4) Object property shorthand: { name } means { name: name }
 const age: number = 30;
  const person = { name1, age };
  console.log(person);

  // ---- Medium ----
  // 5) Destructuring: pull values out of an object or array
  const { name1: n, age: a } = person; // rename while pulling out
  const [first, second] = ["x", "y", "z"];
  console.log(n, a, first, second);

  // 6) Spread (...): copy or merge arrays and objects
  const base = [1, 2];
  console.log([...base, 3], { ...person, city });

  // 7) Optional chaining ?. and nullish ?? : safe access and defaults
  const data: { user?: { email?: string } } = {};
  console.log(data.user?.email ?? "no email");

  // 8) Parameter properties in classes: public/private in the constructor makes and sets the property
  class Page {
    constructor(public url: string, private retries: number = 3) {}
    info(): string { return `${this.url} (${this.retries})`; }
  }
  console.log(new Page("https://x.com").info());

  // ---- Tricky ----
  // 9) Short-circuit: && runs the right side only when the left side is truthy
  const debug: boolean = true;
 debug && console.log("debug is on");

  // 10) Logical assignment: assign only when needed
  let timeout: number | undefined;
  timeout ??= 30;
  console.log(timeout);

 // 11) Numeric separators and exponent
  console.log(1_000_000, 2 ** 10);

  // 12) Unary plus converts a string to a number; !! converts to boolean
 const text: string = "42";
  console.log(+text + 1, !!text);

  // 13) Default values in destructuring
  const { color = "blue", size = 10 } = { color: undefined, size: 5 } as {
  color?: string | undefined;
  size?: number;
};
  console.log(color, size); // blue 5

  // ---- Difficult ----
  // EXAMPLE 1: Utility types (ready-made type shortcuts)
  // Step 1: Partial<T> makes every property optional.
  // Step 2: Pick<T, "key"> keeps only some keys.
  // Step 3: Omit<T, "key"> removes some keys.
  // Step 4: Readonly<T> makes every property read-only. Record<K, V> makes an object with keys K and values V.
  type User = { id: number; name: string; email: string };
  const update: Partial<User> = { name: "New" };
  const idOnly: Pick<User, "id"> = { id: 1 };
  const noEmail: Omit<User, "email"> = { id: 1, name: "A" };
  const roUser: Readonly<User> = { id: 1, name: "A", email: "a@x.com" };
  const scores: Record<string, number> = { math: 90 };
  console.log(update, idOnly, noEmail, roUser, scores);

  // EXAMPLE 2: typeof and keyof to reuse types
  // Step 1: `typeof value` in a type gets the type of an existing value.
  // Step 2: `keyof Type` gives the names of the keys.
  const settings = { url: "x", retries: 3 };
 type Settings = typeof settings;
  type SettingKey = keyof Settings; // "url" | "retries"
  const key: SettingKey = "retries";
  console.log(settings[key]);

  // EXAMPLE 3: Optional catch binding and non-null assertion
  // Step 1: `catch {` works without the error variable if you do not need it.
  // Step 2: `value!` tells TypeScript "this is not null" (no check at runtime, use rarely).
  try { JSON.parse("{bad"); } catch { console.log("invalid JSON"); }
 const el: string | null = "text" as string | null;
  console.log(el!.length);

  // EXAMPLE 4: Import shortcuts (we use these when we write many files)
  // import { a, b } from "./file";         named imports
  // import * as fs from "fs";              import everything under a name
 // import def from "./file";              default import
 // export const x = 1; export default fn; ways to share code from a file

 // EXAMPLE 5: Handy VS Code snippets (type the short word, then press Tab)
 // log       -> console.log()             (type "log" then Tab)
 // for       -> a for loop                | forof -> for...of loop | foreach -> .forEach
 // fn / func are not built in. You can add your own in File > Preferences > Configure Snippets.

