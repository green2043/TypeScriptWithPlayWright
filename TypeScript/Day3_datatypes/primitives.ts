   // Day 3 - Primitive types: number, string, boolean, null, undefined, bigint, symbol
   // Run: npx tsx Day3_datatypes/primitives.ts
   // WHAT IS A PRIMITIVE? A simple, immutable value (not an object). TS lowercase names: number, string, boolean...
   export {};

   // ---- Easy ----
   const age: number = 30; // number covers integers and decimals (there is no separate int/float)
   const price: number = 99.5;
   const name1: string = "Playwright"; // string: text in "double", 'single' or `template` quotes
  const isDone: boolean = false; // boolean: only true or false
  console.log(age, price, name1, isDone);

  // ---- Medium ----
  const hex: number = 0xff; // number literals: hex 0x, binary 0b, octal 0o, with _ separators
  const bin: number = 0b1010;
  const million: number = 1_000_000;
  console.log(hex, bin, million); // 255 10 1000000
  console.log(`Hello ${name1}`, name1.length, name1.toUpperCase()); // string has properties and methods
  console.log(Number.MAX_SAFE_INTEGER, Number.EPSILON); // number limits

  // ---- Tricky ----
  // null = intentionally empty, undefined = not assigned yet
  let notSet: undefined = undefined;
  const empty: null = null;
  console.log(notSet, empty, typeof null, typeof undefined); // typeof null is "object" (JS quirk)
  let declared: number | undefined; // declared but not assigned -> undefined
  console.log(declared);

  console.log(NaN, typeof NaN, Number.isNaN(Number("abc"))); // NaN is a number meaning "Not a Number"
  console.log(1 / 0, Number.isFinite(1 / 0)); // Infinity

  // ---- Difficult ----
  // EXAMPLE 1: bigint (a number type for very big whole numbers)
  // bigint: whole numbers beyond Number.MAX_SAFE_INTEGER (needs target ES2020+)
  // Step 1: a normal number is only exact up to 9007199254740991. After that it loses exactness.
  // Step 2: bigint has no such limit. Write an n after the digits to make one (9007199254740993n).
  // Step 3: big + 1n adds two bigints, so the answer is 9007199254740994n.
  // Step 4: typeof big gives "bigint".
  // Step 5: you cannot mix bigint and number (big + 1). TypeScript shows an error.
  const big: bigint = 9007199254740993n;
  console.log(big + 1n, typeof big); // cannot mix bigint and number in arithmetic
  // console.log(big + 1); // Error: cannot mix

  // EXAMPLE 2: symbol (a value that is always one of a kind)
  // symbol: a unique value, often used as a hidden/unique object key
  // Step 1: Symbol("id") makes a new unique value. "id" is only a label to help you read it.
  // Step 2: we make two symbols with the same label. They are still different values.
  // Step 3: so id1 === id2 is false. toString() shows the label: Symbol(id).
  const id1: symbol = Symbol("id");
  const id2: symbol = Symbol("id");
  console.log(id1 === id2, id1.toString()); // false -> every symbol is unique

  // EXAMPLE 3: string vs String
  // String is a primitive, String (capital) is a wrapper object - always use lowercase
  // Step 1: "a" is a plain text value. Its type is string, and typeof says "string".
  // Step 2: new String("a") wraps the text inside an object. typeof says "object".
  // Step 3: so it prints: string object. Always write lowercase string in your types.
  const s1: string = "a";
  const s2: String = new String("a");
  console.log(typeof s1, typeof s2); // string object

  // EXAMPLE 4: Primitives are copied by value
  // Step 1: x is 1. y gets its own copy of 1.
  // Step 2: we change y to 2. This does not touch x, because they are separate copies.
  // Step 3: so it prints: 1 2.
  let x: number = 1;
  let y: number = x;
  y = 2;
  console.log(x, y); // 1 2 -> x unchanged

