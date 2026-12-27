   // Day 3 - Arrays and Tuples
   // Run: npx tsx Day3_datatypes/arrays-tuples.ts
   // WHAT IS AN ARRAY? An ordered list of values of the same type.
   // WHAT IS A TUPLE? An array with a fixed length where each position has its own type.
   export {};

   // ---- Easy ----
   const nums: number[] = [1, 2, 3]; // type[] syntax
   const names: Array<string> = ["a", "b"]; // Array<type> syntax (generic form, same meaning)
  console.log(nums, names, nums.length, nums[0]);

  // ---- Medium ----
  nums.push(4); // add at the end
  nums.pop(); // remove from the end
  console.log(nums.includes(2), nums.indexOf(3)); // search helpers
  // nums.push("x"); // Error: only numbers allowed

  const person: [string, number] = ["Sam", 30]; // tuple: [string, number], order and length matter
  console.log(person[0], person[1]);
  // const bad: [string, number] = [30, "Sam"]; // Error: wrong order

  // ---- Tricky ----
  const optionalTuple: [string, number?] = ["Sam"]; // ? makes the last element optional
  const withRest: [string, ...number[]] = ["scores", 90, 80, 70]; // rest element in a tuple
  console.log(optionalTuple, withRest);

  const labeled: [name: string, age: number] = ["Ann", 25]; // labels improve readability only
 console.log(labeled);

  // Tuples can still be changed with push (TS does not block it) - use readonly to prevent it
  const fixed: readonly [string, number] = ["x", 1];
  // fixed.push(2); // Error because of readonly
  console.log(fixed);

  // ---- Difficult ----
  // EXAMPLE 1: Array of arrays (2D)
  // Step 1: matrix holds two small arrays: [1,2] and [3,4].
  // Step 2: matrix[1] is the second small array [3,4]. Then [0] is its first item, 3.
  const matrix: number[][] = [[1, 2], [3, 4]]; // array of arrays (2D)
  console.log(matrix[1]?.[0]); // 3

  // EXAMPLE 2: Array of a union type (union = "this OR that")
  // (string | number)[] means: every item is a string or a number. So 1, "two", 3 is fine.
  const mixed: (string | number)[] = [1, "two", 3]; // array of a union type
  console.log(mixed);

  // EXAMPLE 3: Destructuring and spread
  // Destructuring: pick items out of an array into names. first = 1, second = 2.
  // Spread (...): copy all items of an array into a new place.
  // [...nums, ...[10, 20]] puts the items of nums, then 10 and 20, into one new array.
  const [first, second] = nums;
  const merged = [...nums, ...[10, 20]];
 console.log(first, second, merged); // 1 2 [1,2,3,10,20]

  // EXAMPLE 4: Return multiple values from a function using a tuple
  // Step 1: the return type [number, number] says: give back exactly two numbers.
  // Step 2: Math.min and Math.max need separate numbers, so ...arr spreads the array out.
  // Step 3: for [4,1,9] the smallest is 1 and the biggest is 9.
  // Step 4: const [min, max] picks the two values by position.
  const minMax = (arr: number[]): [number, number] => [Math.min(...arr), Math.max(...arr)];
  const [min, max] = minMax([4, 1, 9]);
  console.log(min, max); // 1 9

  // EXAMPLE 5: Array of tuples as a lookup list
  // Step 1: each inner pair is [text, number], like ["a", 1].
  // Step 2: new Map(pairs) turns the pairs into a lookup table (key -> value).
  // Step 3: .get("b") finds the value for key "b", which is 2.
  const pairs: [string, number][] = [["a", 1], ["b", 2]];
  console.log(new Map(pairs).get("b")); // 2

