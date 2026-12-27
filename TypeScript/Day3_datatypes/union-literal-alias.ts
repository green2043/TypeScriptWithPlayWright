   // Day 3 - Union, literal types and type aliases
   // Run: npx tsx Day3_datatypes/union-literal-alias.ts
   // WHAT IS A UNION? "either this or that" type written with |, e.g. string | number.
   // WHAT IS A LITERAL TYPE? A type that allows only one exact value, e.g. "pass".
   // WHAT IS A TYPE ALIAS? `type Name = ...` gives a reusable name to any type (compile time only).
   export {};

   // ---- Easy ----
   let result: string | number = 10; // union: string OR number
  result = "ten";
  console.log(result);

  let status: "pass" | "fail" = "pass"; // literal union: only these exact values
  // status = "skip"; // Error
  console.log(status);

  // ---- Medium ----
  type Id = string | number; // alias for a union
  const userId: Id = 101;
  type Result = "pass" | "fail" | "skip";
  const r: Result = "skip";
  console.log(userId, r);

  const show = (v: string | number): string => (typeof v === "string" ? v.toUpperCase() : v.toFixed(1)); // narrowing
  console.log(show("a"), show(2));

  // ---- Tricky ----
  // Only members common to all union types are accessible without narrowing
  const len = (v: string | string[]): number => v.length; // both have length
  console.log(len("abc"), len(["a", "b"]));

  // Intersection type &: combines types (must satisfy both)
  type Named = { name: string };
  type Aged = { age: number };
  const person: Named & Aged = { name: "Sam", age: 30 };
  console.log(person);

  // Numeric and boolean literals
  type Dice = 1 | 2 | 3 | 4 | 5 | 6;
  const roll: Dice = 4;
  console.log(roll);

  // ---- Difficult ----
  // EXAMPLE 1: Discriminated union
  // Hard word: a discriminated union is a union of shapes that share one field (here `kind`).
  // The value of that field tells you which shape you have.
  // Step 1: Circle has kind "circle" and a radius. Square has kind "square" and a side.
  // Step 2: Shape is Circle OR Square.
  // Step 3: in area, `s.kind === "circle"` checks the kind. TypeScript then knows which shape it is.
  //         So in the true part s.radius is allowed, and in the false part s.side is allowed.
  // Step 4: we pass a square with side 3. 3 ** 2 is 9, so it prints 9.
  type Circle = { kind: "circle"; radius: number };
  type Square = { kind: "square"; side: number };
  type Shape = Circle | Square;
  const area = (s: Shape): number => (s.kind === "circle" ? Math.PI * s.radius ** 2 : s.side ** 2);
  console.log(area({ kind: "square", side: 3 }));

  // EXAMPLE 2: Template literal types
  // Hard word: a template literal type builds a text type from smaller pieces, like `${...}` in normal strings.
  // Step 1: Method is "get" or "post".
  // Step 2: `/api/${Method}` puts each Method inside the text.
  // Step 3: so Endpoint is "/api/get" or "/api/post". Nothing else is allowed.
  type Method = "get" | "post";
  type Endpoint = `/api/${Method}`; // "/api/get" | "/api/post"
  const ep: Endpoint = "/api/get";
 console.log(ep);

  // EXAMPLE 3: Alias for object shape, function shape and generic
  // An alias is just a new name for a type.
  // User: an object with a name, and an age that may be missing.
  // Greeter: a function that takes a string and gives back a string.
  // Box<T>: a box that holds a value of any type T. Box<number> means T is number.
  // (Generic = a type with a blank (T) that you fill in when you use it.)
  type User = { name: string; age?: number }; // ? = optional property
  type Greeter = (name: string) => string;
  type Box<T> = { value: T };
  const g: Greeter = (n) => `Hi ${n}`;
  const b: Box<number> = { value: 5 };
  const u: User = { name: "Sam" };
  console.log(g("Sam"), b, u); // Hi Sam { value: 5 } { name: 'Sam' }

  // EXAMPLE 4: type vs interface
  // type vs interface: both describe shapes; interface can be extended/merged, type can alias unions and primitives
  // Step 1: Animal needs legs. Dog extends Animal, so Dog needs legs AND a bark function.
  // Step 2: d has both, so it is valid. d.bark() returns "woof".
  interface Animal { legs: number }
  interface Dog extends Animal { bark(): string }
  const d: Dog = { legs: 4, bark: () => "woof" };
  console.log(d.bark());

