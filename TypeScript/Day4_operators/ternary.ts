   // Day 4 - Ternary (conditional) operator: condition ? valueIfTrue : valueIfFalse
   // Run: npx tsx Day4_operators/ternary.ts
   export {};

   // ---- Easy ----
   const age: number = 20;
   console.log(age >= 18 ? "Adult" : "Minor"); // picks one of two values based on the condition

   // ---- Medium ----
  const n: number = 7;
  const parity: string = n % 2 === 0 ? "even" : "odd"; // store the result in a variable
  console.log(parity);
  console.log(`Items: ${n} ${n === 1 ? "item" : "items"}`); // use inside template literals
  const max = (a: number, b: number): number => (a > b ? a : b); // concise return
  console.log(max(4, 9));

  // ---- Tricky ----
  // Chained ternary acts like if / else if / else
  const marks: number = 72;
  const grade: string = marks >= 90 ? "A" : marks >= 70 ? "B" : marks >= 40 ? "C" : "F";
  console.log(grade);

  // Both branches should return the same type (or a union type)
  const value: string | number = marks > 50 ? marks : "low";
  console.log(value);

  // Ternary is an expression (returns a value), if is a statement
  const url: string = "https://x.com/" + (marks > 50 ? "pass" : "fail");
  console.log(url);

  // ---- Difficult ----
 // EXAMPLE 1: Choose which function to call.
  // A ternary is "condition ? this : that". It can pick a function, too.
  // marks is 72, so marks > 50 is true and the ternary gives "double".
  // Then (double)(5) calls it with 5. So it prints: 10
  const double = (x: number): number => x * 2;
  const triple = (x: number): number => x * 3;
  console.log((marks > 50 ? double : triple)(5));

  // EXAMPLE 2: Ternary with ??.
  // user.nick is missing (undefined), which counts as false.
  // So the ternary takes the "else" part: user.name ?? "anon".
  // name is "Sam" (not missing), so it prints: Sam
  const user: { nick?: string; name: string } = { name: "Sam" };
  console.log(user.nick ? user.nick : (user.name ?? "anon"));

  // EXAMPLE 3: A lookup object instead of many ternaries.
  // gradeText is like a small dictionary: key -> text.
  // grade is "B" (marks 72), so gradeText["B"] is "Good".
  // If the key is not found, ?? gives "Needs work".
  const gradeText: Record<string, string> = { A: "Excellent", B: "Good", C: "Average" };
  console.log(gradeText[grade] ?? "Needs work");

  // EXAMPLE 4: Narrowing = TypeScript learns the exact type inside a check.
  // v can be a string or a number ("union" = one of several types).
  // If typeof v is "string", TS knows v.length is allowed.
  // Otherwise v is a number, so v.toFixed(1) is allowed.
  // describe("abc") gives text(3). describe(5) gives number(5.0).
  const describe = (v: string | number): string =>
    typeof v === "string" ? `text(${v.length})` : `number(${v.toFixed(1)})`;
  console.log(describe("abc"), describe(5));

