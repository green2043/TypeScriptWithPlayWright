   // Day 4 - Increment / Decrement operators: ++ --
   // Run: npx tsx Day4_operators/increment-decrement.ts
   export {};

   // ---- Easy ----
   let a: number = 5;
   a++; // post-increment adds 1 after the statement -> 6
   console.log(a);
   a--; // post-decrement subtracts 1 -> 5
  console.log(a);

  // ---- Medium ----
 let b: number = 5;
  console.log(b++); // postfix returns the OLD value first (5), then b becomes 6
  console.log(b); // 6
  console.log(++b); // prefix adds first, then returns the NEW value (7)
  console.log(--b); // prefix decrement -> 6

  // ---- Tricky ----
  let x: number = 5;
 const y: number = x++ + ++x; // 5 + 7 -> x was 5 (then 6), then ++x makes 7
  console.log(x, y); // 7 12

  let n: number = 1;
  n = n++; // postfix returns old value, so the assignment overwrites the increment
  console.log(n); // 1

  // ---- Difficult ----
 // EXAMPLE 1: Postfix (count--) in a loop condition.
  // Postfix means: use the OLD value first, then change it.
  // A loop stops when the condition is 0 (0 counts as false).
  // Step 1: count is 3. Check 3 (true), then count becomes 2. Print "tick 2".
  // Step 2: check 2 (true), count becomes 1. Print "tick 1".
  // Step 3: check 1 (true), count becomes 0. Print "tick 0".
  // Step 4: check 0 (false). The loop stops.
  let count: number = 3;
 while (count--) console.log("tick", count); // 2, 1, 0 (condition checks old value)

  // EXAMPLE 2: An id maker.
  // "nextId++" gives the old value, then adds 1.
  // Call 1 gives 100 (nextId becomes 101). Call 2 gives 101. Call 3 gives 102.
  let nextId: number = 100;
 const newId = (): number => nextId++;
  console.log(newId(), newId(), newId()); // 100 101 102

  // EXAMPLE 3: ++ also works on bigint.
  // bigint is a type for very big whole numbers. The "n" at the end marks it.
  // 9007199254740991n is the biggest "safe" normal number, plus one more is risky for number.
  // A bigint stays exact. So big++ gives 9007199254740992n.
  let big: bigint = 9007199254740991n;
  big++;
  console.log(big); // 9007199254740992n
