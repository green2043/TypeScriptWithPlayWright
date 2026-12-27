   // Day 5 - Ternary operator and short-circuit conditions
   // Run: npx tsx Day5_conditionals/ternary-short-circuit.ts
   // WHAT IS A TERNARY? A one-line if/else that gives a value: condition ? valueIfTrue : valueIfFalse
  // WHAT IS SHORT-CIRCUIT? && and || stop early when the answer is already known.
  //   a && b  -> if a is falsy, the result is a (b is never checked)
  //   a || b  -> if a is truthy, the result is a (b is never checked)
   export {};

  // ---- Easy ----
  const age: number = 20;
  console.log(age >= 18 ? "Adult" : "Minor"); // picks one of two values
  const label: string = age % 2 === 0 ? "even" : "odd"; // store the result in a variable
  console.log(label);

  // ---- Medium ----
  const marks: number = 72;
  const grade: string = marks >= 90 ? "A" : marks >= 70 ? "B" : marks >= 40 ? "C" : "F"; // chained ternary
  console.log(grade);

  const count: number = 1;
  console.log(`${count} ${count === 1 ? "item" : "items"}`); // inside a template string

  const name1: string = "";
  console.log(name1 || "Guest"); // || gives a default when the left side is falsy

  // ---- Tricky ----
  // || treats 0 and "" as missing. ?? only reacts to null and undefined.
  const qty: number = 0;
  console.log(qty || 10, qty ?? 10); // 10 0

  // && runs the right side only if the left side is truthy
  const user: { name: string } | null = { name: "Sam" } as { name: string } | null;
  user && console.log("hello", user.name);

  // Both sides of a ternary should have a clear type
  const value: string | number = marks > 50 ? marks : "low";
  console.log(value);

  // Too many chained ternaries are hard to read. Use if/else or a lookup object instead.

  // ---- Difficult ----
  // EXAMPLE 1: Ternary inside a function return (very common)
  // Step 1: the function returns one of two values based on a condition.
  const max = (a: number, b: number): number => (a > b ? a : b);
  console.log(max(4, 9)); // 9

  // EXAMPLE 2: Choose a function with a ternary
  // Step 1: the ternary picks `double` or `triple`.
  // Step 2: the ( ) after the ternary call the chosen function.
 const double = (x: number): number => x * 2;
  const triple = (x: number): number => x * 3;
  console.log((marks > 50 ? double : triple)(5)); // 10

  // EXAMPLE 3: Default values and safe access in one line
  // Step 1: ?. stops if the value is missing (gives undefined).
  // Step 2: ?? gives the backup value.
  const config: { retries?: number; env?: { name?: string } } = {};
  console.log(config.retries ?? 3, config.env?.name ?? "default");

  // EXAMPLE 4: Logical assignment (assign only when needed)
  // Step 1: ??= assigns only if the left side is null or undefined.
  // Step 2: ||= assigns only if the left side is falsy.
  // Step 3: &&= assigns only if the left side is truthy.
  let timeout: number | undefined;
  timeout ??= 30;
  let title: string = "";
  title ||= "Untitled";
  let nick: string | null = "sam";
  nick &&= nick.toUpperCase();
  console.log(timeout, title, nick); // 30 Untitled SAM

  // EXAMPLE 5: Early check in test code (guard with &&)
  // Step 1: the function runs only when `enabled` is true.
  const enabled: boolean = true;
  const run = (): void => console.log("running test");
  enabled && run();

