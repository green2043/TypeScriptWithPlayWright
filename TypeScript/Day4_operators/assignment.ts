   // Day 4 - Assignment operators: = += -= *= /= %= **= ??= ||= &&=
   // Run: npx tsx Day4_operators/assignment.ts
   export {};

   // ---- Easy ----
   let n: number = 10; // = stores a value in a variable
   n += 5; // += same as n = n + 5 -> 15
   n -= 3; // -= same as n = n - 3 -> 12
   console.log(n);

  // ---- Medium ----
  n *= 2; // *= multiply and assign -> 24
  n /= 4; // /= divide and assign -> 6
  n %= 4; // %= remainder and assign -> 2
  n **= 3; // **= power and assign -> 8
  console.log(n);

  let msg: string = "Hello";
  msg += " World"; // += also concatenates strings
  console.log(msg);

  // ---- Tricky ----
  let a: number, b: number;
  a = b = 5; // chained assignment goes right to left, both become 5
  console.log(a, b);

  const arr = [1, 2];
  const copy = arr; // objects/arrays are assigned by reference, not copied
  copy.push(3);
  console.log(arr); // [1, 2, 3] -> original changed too

  // ---- Difficult ----
  // EXAMPLE 1: Destructuring = taking values out of an array or object into small variables.
  // Array: it goes by position. first = 10 (position 0), second = 20 (position 1).
  // Object: it goes by name. name = "Sam" is taken from the object.
  // "age = 18" is a default. The object has no age, so age becomes 18.
  // So it prints: 10 20 Sam 18
  const [first, second] = [10, 20]; // array destructuring by position
  const { name, age = 18 } = { name: "Sam" } as { name: string; age?: number }; // object destructuring with default
  console.log(first, second, name, age);

  // EXAMPLE 2: Swap two variables (change their values with each other).
  // Step 1: The right side [q, p] makes a new array [2, 1].
  // Step 2: Destructuring puts 2 into p and 1 into q.
  // So it prints: 2 1
  let p: number = 1;
  let q: number = 2;
  [p, q] = [q, p]; // destructuring swap
  console.log(p, q);

  // EXAMPLE 3: Logical assignment = assign only when a rule says yes.
  // "falsy" means false, 0, "", null, undefined. "truthy" means anything else.
  // ??= : timeout is undefined (empty), so it gets 30.
  // ||= : flag is false (falsy), so it gets true.
  // &&= : user is "Sam" (truthy), so it becomes "SAM".
  // So it prints: 30 true SAM
  let timeout: number | undefined;
  timeout ??= 30; // assigns only if null/undefined -> 30
  let flag: boolean = false;
  flag ||= true; // assigns only if falsy -> true
  let user: string | null = "Sam";
  user &&= user.toUpperCase(); // assigns only if truthy -> "SAM"
  console.log(timeout, flag, user);

