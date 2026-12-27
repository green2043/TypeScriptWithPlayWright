   // Day 4 - Arithmetic operators: + - * / % **
  // Run: npx tsx Day4_operators/arithmetic.ts
   export {};

   // ---- Easy ----
   const a: number = 10;
   const b: number = 3;
   console.log(a + b); // + adds two numbers -> 13
   console.log(a - b); // - subtracts -> 7
  console.log(a * b); // * multiplies -> 30
  console.log(a / b); // / divides and keeps decimals -> 3.3333333333333335

  // ---- Medium ----
  console.log(a % b); // % gives the remainder -> 1
  console.log(a ** b); // ** is exponent (10 to the power 3) -> 1000
  console.log(10 % 2 === 0 ? "even" : "odd"); // % 2 is the classic even/odd check
  console.log(Math.floor(a / b)); // Math.floor drops decimals for integer division -> 3

  // ---- Tricky ----
  console.log("5" + 3); // + with a string concatenates -> "53"
  console.log(("5" as any) - 3); // - converts string to number -> 2 (TS blocks it unless cast to any)
  console.log(0.1 + 0.2); // floating point precision issue -> 0.30000000000000004
  console.log(Number((0.1 + 0.2).toFixed(2))); // toFixed + Number fixes display rounding -> 0.3
  console.log(-7 % 3); // % keeps the sign of the left operand -> -1
  console.log(5 / 0, -5 / 0, 0 / 0); // divide by zero gives Infinity, -Infinity, NaN (no error)

  // ---- Difficult ----
  // EXAMPLE 1: Turn 3725 seconds into hours, minutes, seconds.
  // "/" is divide. "%" is modulo: it gives the LEFT-OVER after dividing.
  // Math.floor cuts off the decimal part (3.7 becomes 3).
  // Step 1: 3725 / 3600 = 1.03... -> floor -> 1 hour.
  // Step 2: 3725 % 3600 = 125 seconds left over. 125 / 60 = 2.08... -> floor -> 2 minutes.
  // Step 3: 3725 % 60 = 5 seconds left over.
  // So it prints: 1h 2m 5s
  const totalSeconds: number = 3725;
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  console.log(`${h}h ${m}m ${s}s`); // 1h 2m 5s

 // EXAMPLE 2: Go to the next item, and jump back to the start after the last one.
  // "Circular" means it goes round and round like a clock.
  // The array has 3 items, at positions 0, 1, 2.
  // Step 1: i is 2 (the last item). i + 1 = 3.
  // Step 2: 3 % 3 = 0 (nothing left over), so the position is 0.
  // Step 3: position 0 is "chrome". So it prints: chrome
  const browsers: string[] = ["chrome", "firefox", "webkit"];
  const next = (i: number): string => browsers[(i + 1) % browsers.length]!;
  console.log(next(2)); // after the last item it goes back to "chrome"

  // EXAMPLE 3: Modulo that never gives a negative answer.
  // Problem: in JavaScript, -7 % 3 gives -1 (a negative number).
  // Step 1: n % d = -7 % 3 = -1.
  // Step 2: add d: -1 + 3 = 2.
  // Step 3: do % d again: 2 % 3 = 2.
  // The extra "+ d" and "% d" fix the negative. So it prints: 2
  const mod = (n: number, d: number): number => ((n % d) + d) % d;
  console.log(mod(-7, 3)); // 2 (always non-negative)

