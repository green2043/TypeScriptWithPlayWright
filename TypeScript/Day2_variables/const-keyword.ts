   // Day 2 - const keyword
   // Run: npx tsx Day2_variables/const-keyword.ts
   export {};

   // ---- Easy ----
   const PI: number = 3.14159; // const must be initialised at declaration
   console.log(PI);
   // PI = 3; // Error: Cannot assign to 'PI' because it is a constant

  // ---- Medium ----
  // { } has two meanings. 1) A BLOCK: a standalone { } creates a new scope.
  // const declared inside a block is visible only inside that block (same for let, not var).
  {
    const blockConst: string = "inside";
    console.log(blockConst);
  }
  // console.log(blockConst); // Error: Cannot find name 'blockConst' (it lives only inside { })

  // 2) An OBJECT LITERAL: { key: value } after = creates an object (see the Tricky section).
  // Tip: after `=` or `:` the { } is an object; at the start of a statement it is a block.

  // const infers a literal type
  const mode = "dark"; // type is the literal "dark", not just string
  let theme = "dark"; // type is string
  console.log(mode, theme);

  // Naming convention: UPPER_CASE for true constants
  const MAX_RETRIES: number = 3;
  console.log(MAX_RETRIES);

  // ---- Tricky ----
  // const fixes the binding, NOT the content of objects/arrays
  const user = { name: "Sam", age: 30 };
  user.name = "Satya"; // allowed: object content is mutable
  console.log(user);
  // user = { name: "x", age: 1 }; // Error: cannot reassign the variable

  const list: number[] = [1, 2];
  list.push(3); // allowed
  console.log(list);

  // ---- Difficult ----
  // Make content immutable: Readonly, readonly arrays, Object.freeze, as const
  // Immutable = cannot be changed. "const" only stops you from replacing the variable.
  // It does not stop you from changing what is inside an object. These tools lock the inside.

  // EXAMPLE 1: Object.freeze
  // Step 1: Object.freeze locks the object. You cannot add, remove or change its properties.
  // Step 2: Object.isFrozen asks "is it locked?". The answer is true, so it prints true.

  // WHAT IS `frozen`? `frozen` is just the variable name (any name works) that holds the result of
  // Object.freeze(...). What is "frozen" in general? A frozen object is one that can no longer be
  // changed: no adding, deleting or modifying properties. Think of it as "locked / read-only".
 // Object.freeze(obj): a runtime JS function that locks an object's own properties.
  // After freezing you cannot add, delete or change properties (silently ignored, or a
  // TypeError in strict mode). TS also types the result as Readonly, so it errors at compile time.
  // It is SHALLOW: nested objects are not frozen. Check with Object.isFrozen(obj).
  const frozen = Object.freeze({ id: 1, tag: "a" });
  // frozen.id = 2; // Error in TS (readonly) and ignored/throws at runtime in strict mode
  console.log(frozen, Object.isFrozen(frozen)); // true

  // EXAMPLE 2: readonly array
  // "readonly number[]" means: a list of numbers that you can only read.
  // TypeScript shows an error if you try push or pop. The list prints as [ 1, 2, 3 ].
  const ro: readonly number[] = [1, 2, 3]; // TS blocks push/pop etc.
  // ro.push(4); // Error
  console.log(ro);

  // EXAMPLE 3: as const
  // "as const" tells TypeScript: treat every value here as fixed. Nothing can change.
  // Here env is exactly "qa", not just any string. It prints qa.
  // as const: compile-time only (no runtime effect); makes the value deeply readonly with literal types
  const settings = { env: "qa", retries: 2 } as const;
  // settings.env = "prod"; // Error
  console.log(settings.env);

  // WHAT IS A `type`? A type describes the shape/kind of a value (string, number, { url: string }, ...).
  // The `type` keyword creates a type alias: a reusable name for a type, e.g. `type Id = string | number`.
  // It holds no value and exists only at compile time (erased in the generated JS).
  // type: declares a type alias (a name for a type). It exists only at compile time and is erased in JS.
  // Readonly<T> is a built-in utility type that makes every property of T readonly (shallow, compile time only).
  type Cfg = Readonly<{ url: string; port: number }>;
  const cfg: Cfg = { url: "x", port: 80 };
  // cfg.port = 90; // Error: readonly property
  console.log(cfg);

  // type vs Object.freeze: `type`/Readonly protects only while compiling; freeze also protects at runtime.
  // Use both for full safety: const safe: Cfg = Object.freeze({ url: "x", port: 80 });

  // EXAMPLE 4: freeze is shallow
  // Shallow means: only the top layer is locked. Objects inside are not locked.
  // Step 1: "nested" is frozen, so you cannot replace "inner".
  // Step 2: But "inner" is its own object, and it is not frozen.
  // Step 3: So nested.inner.n = 2 works, and it prints 2.
  // Freeze is shallow: nested objects can still change
  const nested = Object.freeze({ inner: { n: 1 } });
  nested.inner.n = 2; // allowed
  console.log(nested.inner.n); // 2

 // Prefer const by default, use let only when the value must change

