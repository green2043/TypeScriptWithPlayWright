   // Day 2 - Type annotation vs type inference
   // Run: npx tsx Day2_variables/type-annotation-inference.ts
   export {};

   // ---- Easy ----
   let name1: string = "Sam"; // explicit annotation: variable: type
   let age: number = 30;
  let isActive: boolean = true;
  console.log(name1, age, isActive);

  // ---- Medium ----
  let city = "Pune"; // inferred as string from the initial value
  let year = 2026; // inferred as number
  // year = "2026"; // Error: string is not assignable to number
  console.log(typeof city, typeof year);
  // Declared without a value and without a type becomes `any` (avoid)
  let loose; // implicit any (allowed here, evolves by assignment)
  loose = 5;
  loose = "now text";
  console.log(loose);

  // ---- Tricky ----
  const fixed = "hello"; // const gives the literal type "hello"
  let widened = "hello"; // let gives string
  console.log(fixed, widened);

  // Arrays and objects are inferred too
  const nums = [1, 2, 3]; // number[]
  const person = { name: "Sam", age: 30 }; // { name: string; age: number }
  // person.email = "x"; // Error: property does not exist
  console.log(nums, person);

  // Mixed array infers a union
  const mixed = [1, "two", true]; // (string | number | boolean)[]
  console.log(mixed);

  // ---- Difficult ----
  // Annotate when inference is too wide or not possible
  // Inference means TypeScript guesses the type from the value. An annotation is when you write the type yourself.

  // EXAMPLE 1: annotation needed
  // Step 1: id has no starting value, so TypeScript cannot guess. We write string | number.
  // Step 2: It can hold a number (10) and then a string ("A10"). It prints A10.
  let id: string | number; // needs an annotation because there is no initial value
  id = 10;
  id = "A10";
  console.log(id);

  // EXAMPLE 2: inferred return type
  // a + b is number + number, so TypeScript knows the result is a number. It prints 3.
  // Function return types are inferred, but annotate public functions
  const add = (a: number, b: number) => a + b; // return type inferred as number
  console.log(add(1, 2));

  // EXAMPLE 3: contextual typing
  // Contextual means "from the surroundings". The list holds numbers, so n must be a number.
 // We did not write the type of n. map doubles each one. It prints [ 2, 4, 6 ].
  // Contextual typing: parameter types come from the context
  const doubled = [1, 2, 3].map((n) => n * 2); // n is inferred as number
  console.log(doubled);

  // EXAMPLE 4: satisfies
  // Step 1: "satisfies" checks the object follows the rule: every value is a string or a number list.
  // Step 2: It does NOT change the type. TypeScript still knows red is a number list.
  // Step 3: So red.map works. It adds 1 to each number and prints [ 256, 1, 1 ].
  // satisfies keeps the inferred narrow type while checking shape
  const palette = { red: [255, 0, 0], green: "#00ff00" } satisfies Record<string, string | number[]>;
  console.log(palette.red.map((n) => n + 1)); // still known as number[]

  // EXAMPLE 5: type assertion
  // An assertion ("as string") tells TypeScript: "trust me, this is a string".
  // el is "unknown", so we cannot use it directly. After "as string" we can read length. It prints 4.
  // Type assertion when you know more than the compiler
  const el: unknown = "text";
  console.log((el as string).length);

  // EXAMPLE 6: typeof in a type
  // "typeof person" takes the type of the existing variable person and gives it a name, Person.
  // So p2 must have the same shape as person (name and age). It prints the object.
  // typeof type query: reuse the inferred type
  type Person = typeof person;
  const p2: Person = { name: "Ann", age: 25 };
  console.log(p2);

