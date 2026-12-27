   // Day 6 - for loop
   // Run: npx tsx Day6_loops/for-loop.ts
   // WHAT IS A LOOP? A loop runs the same code again and again.
   // WHAT IS A for LOOP? Best when you know how many times to repeat.
   // Shape: for (start; condition; step) { body }
   //   start     = runs once at the beginning
   //   condition = checked before every round; the loop stops when it is false
   //   step      = runs after every round
   export {};

  // ---- Easy ----
  for (let i = 1; i <= 3; i++) console.log("round", i); // prints 1, 2, 3
  for (let i = 3; i >= 1; i--) console.log("countdown", i); // counts down: 3, 2, 1
  for (let i = 0; i <= 10; i += 5) console.log("step 5:", i); // i += 5 jumps by 5: 0, 5, 10

  // ---- Medium ----
  let sum: number = 0;
  for (let i = 1; i <= 5; i++) sum += i; // add 1+2+3+4+5
  console.log("sum:", sum); // 15

  const colors: string[] = ["red", "green", "blue"];
  for (let i = 0; i < colors.length; i++) console.log(i, colors[i]); // i is the index of each item

  for (let i = 1; i <= 5; i++) {
    if (i % 2 === 0) console.log(i, "is even"); // % gives the remainder, 0 means even
  }

  // ---- Tricky ----
  for (let i = 0; i < 3; i++) { /* i only exists inside the loop */ }
  // console.log(i); // Error: i is not visible outside (because of let)

  let k: number;
  for (k = 0; k < 3; k++) {} // declare k outside to use it after the loop
  console.log("k after loop:", k); // 3

  for (let i = 0, j = 10; i < j; i += 4, j -= 4) console.log(i, j); // two variables in one loop

  // ---- Difficult ----
  // EXAMPLE 1: Loop with no parts (infinite loop that we stop ourselves)
  // Step 1: for (;;) has no condition, so it never stops by itself.
  // Step 2: we use `break` to leave the loop when we are done.
  let tries: number = 0;
  for (;;) {
    tries++;
    if (tries === 3) break;
  }
  console.log("tries:", tries); // 3

  // EXAMPLE 2: Find the biggest number in a list
  // Step 1: start with the first number as the "biggest so far".
  // Step 2: look at the other numbers one by one.
  // Step 3: if a number is bigger, remember it instead.
  const nums: number[] = [4, 9, 2, 7];
  let biggest: number = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > biggest) biggest = nums[i];
  }
  console.log("biggest:", biggest); // 9

  // EXAMPLE 3: Reverse a string
  // Step 1: start at the LAST letter (length - 1).
  // Step 2: go backwards to the first letter (index 0).
  // Step 3: add each letter to a new string.
  const word: string = "Playwright";
  let reversed: string = "";
  for (let i = word.length - 1; i >= 0; i--) reversed += word[i];
  console.log(reversed); // "thgirwyalP"

  // EXAMPLE 4: Fibonacci numbers (each number is the sum of the two before it)
  // Step 1: start with 0 and 1.
  // Step 2: in each round, the next number = a + b.
  // Step 3: then move forward: a becomes b, b becomes the new number.
  let a: number = 0, b: number = 1;
  const fib: number[] = [];
  for (let i = 0; i < 8; i++) {
    fib.push(a);
    [a, b] = [b, a + b]; // update both at the same time
  }
  console.log(fib); // [0,1,1,2,3,5,8,13]

  // EXAMPLE 5: Prime number check
  // A prime number divides only by 1 and itself.
  // Step 1: numbers below 2 are not prime.
  // Step 2: try dividing by 2, 3, 4... up to the square root of n (enough to check).
  // Step 3: if any number divides it with remainder 0, it is not prime.
  const isPrime = (n: number): boolean => {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++) {
      if (n % i === 0) return false;
    }
    return true;
  };
  console.log(isPrime(7), isPrime(10)); // true false

