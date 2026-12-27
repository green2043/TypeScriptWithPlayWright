   // Day 5 - switch statement
   // Run: npx tsx Day5_conditionals/switch.ts
   // WHAT IS switch? Picks one block of code to run by comparing one value with many cases.
   //   Good when you compare ONE value with many fixed options.
   //   It compares with === (same value AND same type).
   // WHAT IS break? Stops the switch. Without it, the code "falls through" into the next case.
   // WHAT IS default? Runs when no case matches (like else).
   export {};

  // ---- Easy ----
  const day: number = 3;
  switch (day) {
    case 1:
      console.log("Monday");
      break;
    case 2:
      console.log("Tuesday");
      break;
   case 3:
      console.log("Wednesday");
      break;
    default:
      console.log("Other day");
  }

  // ---- Medium ----
  const browser: string = "firefox";
  switch (browser) {
    case "chrome":
      console.log("Chromium engine");
      break;
    case "firefox":
      console.log("Gecko engine");
      break;
    default:
      console.log("Unknown browser");
  }

  // Group cases: no break between them means they share the same code
  const fruit: string = "apple";
  switch (fruit) {
    case "apple":
    case "pear":
    case "mango":
      console.log("sweet fruit");
      break;
    case "lemon":
      console.log("sour fruit");
      break;
  }

  // ---- Tricky ----
  // Forgetting break = fall-through. Every case after the match also runs, until a break.
  const n: number = 1;
  switch (n) {
    case 1:
      console.log("one");
      // no break here!
    case 2:
      console.log("two (runs too because of fall-through)");
      break;
    case 3:
      console.log("three");
  }

  // switch uses === : the string "1" does not match the number 1
  const input: string = "1";
  switch (input) {
    case "1":
      console.log("string one matched");
      break;
    default:
      console.log("no match");
  }

  // Variables inside a case: use { } to keep them in their own block
  switch (n) {
    case 1: {
      const msg: string = "scoped to this case";
      console.log(msg);
      break;
    }
  }

  // ---- Difficult ----
  // EXAMPLE 1: switch (true) to use ranges
  // Step 1: switch compares the value true with each case.
  // Step 2: the first case whose condition gives true runs.
  const marks: number = 72;
  switch (true) {
    case marks >= 90: console.log("A"); break;
    case marks >= 70: console.log("B"); break;
    default: console.log("C or below");
  }

  // EXAMPLE 2: Return directly from a switch inside a function (no break needed)
  // Step 1: `return` leaves the whole function, so there is no fall-through.
  const launch = (b: string): string => {
    switch (b) {
     case "chrome": return "chromium";
     case "firefox": return "firefox";
     default: return "webkit";
   }
 };
 console.log(launch("chrome"), launch("safari"));

 // EXAMPLE 3: switch with a union type, and a check that all cases are handled
 // Step 1: Status can only be 3 strings.
 // Step 2: in `default`, if every case is handled, nothing is left, so the type is never.
 // Step 3: if you add a new status and forget it, `const _check: never = s` shows an error.
 type Status = "pass" | "fail" | "skip";
 const icon = (s: Status): string => {
   switch (s) {
     case "pass": return "OK";
     case "fail": return "X";
     case "skip": return "-";
     default: {
       const _check: never = s;
       return _check;
     }
   }
 };
 console.log(icon("pass"), icon("fail"), icon("skip"));

 // EXAMPLE 4: Narrowing with a switch on a shared field (discriminated union)
 // Step 1: every shape has a `kind` field with a different fixed text.
 // Step 2: inside case "circle", TypeScript knows the object has `radius`.
 type Shape = { kind: "circle"; radius: number } | { kind: "rect"; w: number; h: number };
 const area = (s: Shape): number => {
   switch (s.kind) {
     case "circle": return Math.round(Math.PI * s.radius ** 2);
     case "rect": return s.w * s.h;
   }
 };
 console.log(area({ kind: "circle", radius: 2 }), area({ kind: "rect", w: 3, h: 4 }));
 // EXAMPLE 5: switch vs if-else vs object lookup
 // switch    : one value, many fixed options
 // if-else   : ranges and complex conditions
 // object map: when you only need to return a value for a key
 const colors: Record<string, string> = { red: "#f00", green: "#0f0" };
 console.log(colors["red"] ?? "#000");

