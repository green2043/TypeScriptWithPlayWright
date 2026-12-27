   // Day 4 - Logical operators: && || !
   // Run: npx tsx Day4_operators/logical.ts
   export {};

   // ---- Easy ----
   console.log(true && true); // && is true only if both sides are true
   console.log(true && false); // false
   console.log(false || true); // || is true if at least one side is true
   console.log(!true); // ! flips the boolean -> false

  // ---- Medium ----
  const age: number = 25;
  const hasId: boolean = true;
  console.log(age >= 18 && hasId); // combine conditions -> true
  console.log(age < 18 || hasId); // true because hasId is true
  console.log(!(age > 30)); // negate a comparison -> true
  const text: string = "text", zeroVal: number = 0;
  console.log(!!text, !!zeroVal); // !! converts any value to boolean -> true false

  // ---- Tricky ----
  // && and || return one of the operands, not always true/false
  const str1: string = "a", empty: string = "", zero: number = 0;
  console.log(str1 && "b"); // && returns the first falsy or the last value -> "b"
  console.log(empty && "b"); // "" (first falsy value)
  console.log(empty || "default"); // || returns the first truthy value -> "default"
  console.log(zero || null || "x"); // "x"

  // short circuit: right side runs only if needed
  const log = (m: string): boolean => { console.log("called", m); return true; };
  false && log("and"); // not called because left is false
  true || log("or"); // not called because left is true

  // ---- Difficult ----
  // EXAMPLE 1: Default value.
  // "||" uses the right side if the left is falsy (false, 0, "", null, undefined).
  // "??" uses the right side only if the left is null or undefined.
  // port is 0. With ||, 0 is falsy, so we get 3000.
  // With ??, 0 is a real value, so we keep 0.
  // So it prints: 3000 0
  const port: number = 0;
  console.log(port || 3000, port ?? 3000); // 3000 0

  // EXAMPLE 2: Guard = a check before using something.
  // "&&" stops if the left side is falsy. It only runs the right side if the left is truthy.
  // user is not null, so the right side runs and prints: SAM
  // If user was null, nothing would run and no error would happen.
  const user: { name: string } | null = { name: "Sam" };
  user && console.log(user.name.toUpperCase());

  // EXAMPLE 3: De Morgan's law (a rule about "not").
  // Left: A && B = true && false = false. Then ! makes it true.
  // Right: !A = false, !B = true. false || true = true.
  // Both sides are true, so === gives true.
  const A = true, B = false;
  console.log(!(A && B) === (!A || !B)); // true

  // EXAMPLE 4: Precedence = which operator runs first. Order: ! then && then ||.
  // Line 1: false && false runs first = false. Then true || false = true.
  // Line 2: the brackets run first. true || false = true. Then true && false = false.
  // Same symbols, different brackets, different answer.
  console.log(true || (false && false)); // true
  console.log((true || false) && false); // false (parentheses change the result)

