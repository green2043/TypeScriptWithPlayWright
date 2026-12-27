   // Day 3 - Enums
   // Run: npx tsx Day3_datatypes/enums.ts
   // WHAT IS AN ENUM? A named set of constant values, e.g. Browser.Chrome instead of magic numbers/strings.
   export {};

   // ---- Easy ----
   enum Browser { Chrome, Firefox, Webkit } // numeric enum: values start at 0 and auto-increment
   console.log(Browser.Chrome, Browser.Firefox, Browser.Webkit); // 0 1 2

  // ---- Medium ----
  enum Status { Pass = 1, Fail, Skip } // set the first value, the rest continue: 1 2 3
  console.log(Status.Fail); // 2
  enum Env { QA = "qa", PROD = "prod" } // string enum: every member needs a value
  console.log(Env.QA, Env.PROD);

  // ---- Tricky ----
  console.log(Browser[0]); // numeric enums have reverse mapping: value -> name ("Chrome")
  console.log(Env.QA === "qa"); // string enums have no reverse mapping
  // Using an enum as a type
  const pick = (b: Browser): string => Browser[b];
  console.log(pick(Browser.Webkit));

  // Custom and computed values
  enum Code { Ok = 200, NotFound = 404, Server = 500 }
  console.log(Code.NotFound);
  enum Size { Small = 1, Big = Small * 10 } // computed member
  console.log(Size.Big);

  // ---- Difficult ----
  // EXAMPLE 1: const enum (a lighter enum)
  // const enum: inlined at compile time, no runtime object (smaller output)
  // Step 1: a normal enum becomes a real object in the final JavaScript.
  // Step 2: a const enum does not. The compiler replaces Level.High with its number, 1.
  // Step 3: so the output is 1. Low is 0 and High is 1.
  const enum Level { Low, High }
  console.log(Level.High);

  // EXAMPLE 2: Loop over enums
  // Iterate over a string enum
  // Object.values gives all the values: "qa" and "prod". Each one is printed.
  for (const value of Object.values(Env)) console.log(value);
  // Numeric enums include both names and numbers (the reverse mapping), so filter.
  // Step 1: Object.keys(Browser) gives "0","1","2","Chrome","Firefox","Webkit".
  // Step 2: Number("Chrome") is NaN (not a number), so isNaN is true and we keep it.
  // Step 3: Number("0") is 0, so isNaN is false and we drop it.
  console.log(Object.keys(Browser).filter((k) => isNaN(Number(k)))); // ["Chrome","Firefox","Webkit"]

  // EXAMPLE 3: Enum vs union of string literals
  // Enum vs union of string literals: a union has zero runtime code and is often preferred
  // A union type like "qa" | "prod" only exists while you write code. It adds nothing to the output.
  type EnvUnion = "qa" | "prod";
  const e: EnvUnion = "qa";
  console.log(e);

  // EXAMPLE 4: Real use: choose a Playwright browser by enum
  // Step 1: launch gets a Browser value.
  // Step 2: switch checks it against each case.
  // Step 3: we pass Browser.Firefox, so case Browser.Firefox matches and returns "firefox".
  // Step 4: any other browser goes to default and returns "webkit".
  const launch = (b: Browser): string => {
    switch (b) {
      case Browser.Chrome: return "chromium";
      case Browser.Firefox: return "firefox";
      default: return "webkit";
    }
  };
  console.log(launch(Browser.Firefox));

