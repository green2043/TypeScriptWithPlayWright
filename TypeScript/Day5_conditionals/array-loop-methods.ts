   // Day 6 - Array loop methods: forEach, map, filter, reduce, find, some, every
   // Run: npx tsx Day6_loops/array-loop-methods.ts
   // WHAT ARE THEY? Ready-made loops on arrays. You give each one a small function (a callback).
   //   forEach = do something for each item (returns nothing)
   //   map     = make a NEW array by changing each item
   //   filter  = make a NEW array with only the items that pass a test
   //   reduce  = combine all items into ONE value
   //   find    = get the FIRST item that passes a test
   //   some    = is there AT LEAST ONE item that passes?
  //   every   = do ALL items pass?
  export {};

  // ---- Easy ----
  const nums: number[] = [1, 2, 3, 4, 5];
  nums.forEach((n) => console.log("item", n)); // just runs code for each item
  console.log(nums.map((n) => n * 2)); // [2,4,6,8,10]
  console.log(nums.filter((n) => n % 2 === 0)); // [2,4]

  // ---- Medium ----
  console.log(nums.reduce((total, n) => total + n, 0)); // 15 (total starts at 0)
  console.log(nums.find((n) => n > 3)); // 4 (first match only)
  console.log(nums.some((n) => n > 4), nums.every((n) => n > 0)); // true true
  nums.forEach((n, index) => console.log(index, n)); // the callback also receives the index

  // ---- Tricky ----
  // forEach returns undefined, so you cannot chain from it
  const result = nums.forEach(() => {});
  console.log(result); // undefined
  // map must return a value, or you get undefined items
  console.log(nums.map((n) => { if (n > 3) return n; })); // [undefined, undefined, undefined, 4, 5]
  // find returns undefined when nothing matches; filter returns an empty array
  console.log(nums.find((n) => n > 100), nums.filter((n) => n > 100));
  // Do not forget the starting value in reduce; with an empty array it throws an error without one
  console.log([].reduce((t: number, n: number) => t + n, 0)); // 0

  // ---- Difficult ----
  // EXAMPLE 1: Chain methods (the output of one is the input of the next)
  // Step 1: filter keeps even numbers: [2, 4]
  // Step 2: map doubles them: [4, 8]
  // Step 3: reduce adds them: 12
  console.log(nums.filter((n) => n % 2 === 0).map((n) => n * 2).reduce((t, n) => t + n, 0));

  // EXAMPLE 2: Work with a list of objects (like test results)
  type Test = { name: string; passed: boolean; ms: number };
  const tests: Test[] = [
    { name: "login", passed: true, ms: 120 },
    { name: "search", passed: false, ms: 300 },
    { name: "logout", passed: true, ms: 80 },
  ];
  // Step 1: get only the names of failed tests.
  console.log(tests.filter((t) => !t.passed).map((t) => t.name)); // ["search"]
  // Step 2: total time of all tests.
  console.log(tests.reduce((sum, t) => sum + t.ms, 0)); // 500

  // EXAMPLE 3: Group items with reduce
  // Step 1: the "total" in reduce can be an object, not only a number.
  // Step 2: for each test, put its name in the "passed" list or the "failed" list.
  const grouped = tests.reduce<Record<string, string[]>>((acc, t) => {
    const key = t.passed ? "passed" : "failed";
    (acc[key] ??= []).push(t.name); // ??= creates the list if it does not exist yet
    return acc;
  }, {});
  console.log(grouped); // { passed: ["login","logout"], failed: ["search"] }

  // EXAMPLE 4: flatMap = map + flatten one level
  // Step 1: each word is turned into an array of letters, then all arrays are joined into one.
  console.log(["ab", "cd"].flatMap((w) => w.split(""))); // ["a","b","c","d"]

  // EXAMPLE 5: Remove duplicates
  // Step 1: a Set keeps only unique values.
  // Step 2: [...set] turns it back into an array.
  console.log([...new Set([1, 2, 2, 3, 3])]); // [1,2,3]

