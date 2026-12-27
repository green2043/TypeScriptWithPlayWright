   // Day 6 - while and do...while loops
   // Run: npx tsx Day6_loops/while-do-while.ts
   // WHAT IS while? Repeats while the condition is true. It checks BEFORE each round.
   //   Use it when you do not know how many rounds you need.
   // WHAT IS do...while? Runs the body first, then checks. So it runs AT LEAST ONCE.
   export {};

   // ---- Easy ----
  let w: number = 0;
  while (w < 3) { // check first, then run
    console.log("while", w);
    w++; // do not forget this, or the loop never ends
  }

  let d: number = 0;
  do { // run first, then check
    console.log("do-while", d);
    d++;
  } while (d < 3);

  // ---- Medium ----
  let n: number = 5;
  let fact: number = 1;
  while (n > 1) { fact *= n; n--; } // 5 * 4 * 3 * 2
  console.log("factorial:", fact); // 120

  let x: number = 100;
  let halves: number = 0;
  while (x > 1) { x = x / 2; halves++; } // how many times can we halve 100?
  console.log("halves:", halves); // 7

  // ---- Tricky ----
  // The big difference: the condition is false at the start
  let a: number = 10;
  while (a < 5) console.log("while never runs");
  do { console.log("do-while runs once"); } while (a < 5);

  // A loop that checks something other than a counter
  const stack: number[] = [1, 2, 3];
  while (stack.length > 0) console.log("pop", stack.pop()); // pop removes the last item; empty list stops the loop

  // ---- Difficult ----
  // EXAMPLE 1: Count the digits of a number
  // Step 1: dividing by 10 and dropping decimals removes the last digit.
  // Step 2: count how many times we can do that until the number is 0.
  let num: number = 98765;
  let digits: number = 0;
  while (num > 0) {
    num = Math.floor(num / 10); // 98765 -> 9876 -> 987 -> 98 -> 9 -> 0
    digits++;
}
 console.log("digits:", digits); // 5

  // EXAMPLE 2: Sum of digits
  // Step 1: num % 10 gives the last digit.
  // Step 2: add it to the total, then remove it with / 10.
  let value: number = 1234;
  let total: number = 0;
  while (value > 0) {
    total += value % 10;
    value = Math.floor(value / 10);
  }
  console.log("sum of digits:", total); // 10

  // EXAMPLE 3: Retry until it works (very common in test automation)
  // Step 1: try an action.
  // Step 2: if it fails, try again, but stop after 5 tries so the loop cannot run forever.
  let attempt: number = 0;
  let success: boolean = false;
  while (!success && attempt < 5) {
    attempt++;
    success = attempt === 3; // pretend it works on the 3rd try
  }
  console.log("attempts used:", attempt, "success:", success); // 3 true

  // EXAMPLE 4: Greatest common divisor (Euclid's way)
  // Step 1: replace (a, b) with (b, a % b).
  // Step 2: repeat until b is 0. The answer is a.
  let p: number = 48, q: number = 18;
  while (q !== 0) [p, q] = [q, p % q];
  console.log("gcd:", p); // 6

