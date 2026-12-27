   // Day 4 - Comparison operators: == != === !== > < >= <=
   // Run: npx tsx Day4_operators/comparison.ts
   export {};

   // ---- Easy ----
   const a: number = 10;
   const b: number = 3;
   console.log(a > b); // > greater than -> true
   console.log(a < b); // < less than -> false
  console.log(a >= 10); // >= greater or equal -> true
  console.log(a <= 9); // <= less or equal -> false
  console.log(a !== b); // !== not equal -> true

  // ---- Medium ----
  console.log(a === 10); // === strict equal checks value AND type -> true
  const str: string = "10";
  console.log(a === (str as unknown)); // different types -> false
  console.log(a == (str as unknown)); // == loose equal converts types -> true (avoid ==)
  console.log("apple" < "banana"); // strings compare alphabetically (by character code)

  // ---- Tricky ----
  const notNum: number = NaN;
  console.log(notNum === notNum); // NaN is never equal to itself -> false
  console.log(Number.isNaN(NaN)); // use Number.isNaN to detect NaN -> true
  console.log(null == undefined); // loose equality treats them as equal -> true
  console.log(null === undefined); // strict equality does not -> false
  console.log("10" > "9"); // string comparison is character by character -> false
  console.log(Number("10") > Number("9")); // convert to number first -> true
  console.log(10 === (Number("10") as number)); // === compares equal numbers -> true

  // ---- Difficult ----
  // EXAMPLE 1: Objects compare by reference, not by content.
  // "Reference" means the place in memory where the object lives.
  // o1 and o2 look the same, but they are two different objects in memory. So false.
  // o3 = o1 points to the SAME object. So true.
  // So it prints: false true
  const o1 = { id: 1 };
  const o2 = { id: 1 };
  const o3 = o1;
  console.log(o1 === o2, o1 === o3); // false true

  // EXAMPLE 2: Compare the content of two objects.
  // JSON.stringify turns each object into text: '{"id":1}'.
  // Two equal texts are === true. This only works for simple objects.
  console.log(JSON.stringify(o1) === JSON.stringify(o2)); // true

  // EXAMPLE 3: Sorting numbers.
  // By default, sort() turns numbers into text and sorts like a dictionary.
  // As text, "1" < "10" < "9", so the result is [1, 10, 9].
  // A "comparator" is a small function that tells sort how to compare two items.
  // (x, y) => x - y: a negative answer means x goes first. So we get [1, 9, 10].
  console.log([10, 9, 1].sort()); // [1, 10, 9]
  console.log([10, 9, 1].sort((x, y) => x - y)); // [1, 9, 10]

  // EXAMPLE 4: Object.is is a stricter way to compare.
  // NaN means "not a number". With ===, NaN === NaN is false. Object.is says true.
  // 0 and -0 are equal with ===, but Object.is says they are different.
  // So it prints: true false
  console.log(Object.is(NaN, NaN), Object.is(0, -0)); // true false

