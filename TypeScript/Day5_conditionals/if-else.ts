   // Day 5 - if, else if, else
   // Run: npx tsx Day5_conditionals/if-else.ts
   // WHAT IS A CONDITIONAL? Code that runs only when a condition is true.
   // A condition is any expression that gives true or false (like age >= 18).
   export {};

   // ---- Easy ----
   const age: number = 20;
   if (age >= 18) {
    console.log("Adult"); // runs only when the condition is true
  }

  if (age < 18) {
    console.log("Minor");
  } else {
    console.log("Adult (else part)"); // runs when the condition is false
  }

  // ---- Medium ----
  const marks: number = 72;
  if (marks >= 90) {
    console.log("Grade A");
  } else if (marks >= 70) { // checked only if the first condition was false
    console.log("Grade B");
  } else if (marks >= 40) {
    console.log("Grade C");
  } else {
    console.log("Fail");
  }
  // Only the FIRST true branch runs. The rest are skipped.

  const num: number = 7;
  if (num % 2 === 0) console.log("even"); else console.log("odd"); // short form without { } (use { } to stay safe)

  // Combine conditions with && (and), || (or), ! (not)
  const hasTicket: boolean = true;
  if (age >= 18 && hasTicket) console.log("Can enter");
  if (age < 5 || age > 60) console.log("Free entry"); else console.log("Paid entry");

  // ---- Tricky ----
  // Order matters: put the most specific condition first
  const score: number = 95;
  if (score >= 50) console.log("pass (but this hides the A grade below)");
  else if (score >= 90) console.log("A grade (never reached)");

  // = is assignment, === is comparison. A common mistake:
  let flag: number = 0;
  // if (flag = 1) {} // TypeScript warns; this would assign 1, not compare
  if (flag === 0) console.log("flag is 0");

  // Truthy and falsy: the condition does not have to be a boolean
  // Falsy values: false, 0, "", null, undefined, NaN. Everything else is truthy.
  const text: string = "";
  if (!text) console.log("empty string is falsy");
  const items: number[] = [];
  if (items.length) console.log("has items"); else console.log("no items"); // 0 is falsy
  // Note: an empty array [] is truthy! Check .length instead.
  if (items) console.log("[] is truthy");

  // ---- Difficult ----
  // EXAMPLE 1: Type narrowing (TypeScript learns the type inside the if)
  // Step 1: v can be a string or a number.
  // Step 2: inside `if (typeof v === "string")`, TypeScript knows v is a string, so .toUpperCase() is allowed.
  // Step 3: after the if, v can only be a number.
  const describe = (v: string | number): string => {
    if (typeof v === "string") return `text: ${v.toUpperCase()}`;
    return `number: ${v.toFixed(1)}`;
  };
  console.log(describe("abc"), describe(5));

  // EXAMPLE 2: Early return (guard clauses) instead of deep nesting
  // Step 1: check the bad cases first and return right away.
  // Step 2: the main code stays flat and easy to read.
  const canVote = (age: number | null, citizen: boolean): string => {
    if (age === null) return "age unknown";
    if (age < 18) return "too young";
    if (!citizen) return "not a citizen";
    return "can vote";
  };
  console.log(canVote(20, true), canVote(null, true), canVote(16, true));

  // EXAMPLE 3: Check for null or undefined safely
  // Step 1: user may be missing (null).
  // Step 2: `user?.name` returns undefined instead of crashing when user is null.
  const user: { name: string } | null = null as { name: string } | null;
  if (user?.name) console.log(user.name); else console.log("no user");

  // EXAMPLE 4: Leap year rule (many conditions together)
  // A year is a leap year if: divisible by 4, but not by 100, unless it is divisible by 400.
  const isLeap = (y: number): boolean => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  console.log(isLeap(2024), isLeap(1900), isLeap(2000)); // true false true

  // EXAMPLE 5: Replace long if-else chains with a lookup object
  // Step 1: put the answers in an object.
  // Step 2: read the answer by key. Use ?? for the default value.
  const grades: Record<string, string> = { A: "Excellent", B: "Good", C: "Average" };
  console.log(grades["B"] ?? "Unknown", grades["Z"] ?? "Unknown");

