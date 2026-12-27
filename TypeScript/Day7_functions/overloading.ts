   // Day 7 - Function overloading
   // Run: npx tsx Day7_functions/overloading.ts
   // WHAT IS OVERLOADING? One function name with several "signatures" (ways to call it).
   // You write the signatures first (only the shape), then ONE real function (the implementation).
   // TypeScript checks calls against the signatures, and hides the implementation signature.
   // Why use it? When the return type depends on the input type.
   export {};

   // ---- Easy ----
  function show(value: string): string; // signature 1: string in, string out
  function show(value: number): number; // signature 2: number in, number out
  function show(value: string | number): string | number { // the real function (not visible to callers)
    return value;
  }
  console.log(show("a"), show(1));
  // show(true); // Error: no signature accepts a boolean

  // ---- Medium ----
  // Different number of parameters
  function area(side: number): number;
  function area(width: number, height: number): number;
  function area(a: number, b?: number): number {
    return b === undefined ? a * a : a * b; // one argument = square, two = rectangle
  }
  console.log(area(3), area(3, 4)); // 9 12

  // ---- Tricky ----
  // The implementation must accept everything the signatures accept
  // function bad(a: string): void;
  // function bad(a: number): void;
  // function bad(a: string) {} // Error: does not handle number

  // Order matters: TypeScript picks the FIRST signature that fits. Put the most specific one first.
  function pick(x: "a"): "A";
  function pick(x: string): string;
  function pick(x: string): string { return x.toUpperCase(); }
  const t = pick("a"); // type is "A" (the first signature matched)
  console.log(t);

  // A union type is often simpler than overloads when the return type is the same
  const simple = (v: string | number): string => String(v);
  console.log(simple(5));

  // ---- Difficult ----
  // EXAMPLE 1: Return type that changes with the input
  // Step 1: array in -> number[] out. Step 2: single value in -> single value out.
  // Step 3: the caller gets the exact type, without extra checks.
  function double(n: number): number;
  function double(n: number[]): number[];
  function double(n: number | number[]): number | number[] {
    return Array.isArray(n) ? n.map((x) => x * 2) : n * 2;
  }
  const one: number = double(4); // number
  const many: number[] = double([1, 2]); // number[]
  console.log(one, many);

  // EXAMPLE 2: Overloads in a type of an object (a function with many ways to call it)
  // Step 1: describe the overloads in a type with several call signatures.
  // Step 2: write one arrow function that satisfies all of them.
  type Parse = {
    (value: string): number;
    (value: number): string;
  };
  const parse: Parse = (value: any): any => (typeof value === "string" ? Number(value) : String(value));
  console.log(parse("42") + 1, parse(42) + "!"); // 43 "42!"

  // EXAMPLE 3: Overloads in a class method (works the same way)
  class Printer {
    print(x: string): string;
    print(x: string[]): string;
    print(x: string | string[]): string {
    return Array.isArray(x) ? x.join(", ") : x;
    }
  }
  console.log(new Printer().print(["a", "b"]));

  // EXAMPLE 4: Interview note
  // JavaScript has NO real overloading. TypeScript overloads exist only at compile time.
  // After compiling, there is just one function with the implementation.