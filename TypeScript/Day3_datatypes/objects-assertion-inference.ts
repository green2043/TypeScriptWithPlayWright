   // Day 3 - Object types, type assertion and type inference
   // Run: npx tsx Day3_datatypes/objects-assertion-inference.ts
   // WHAT IS AN OBJECT TYPE? Describes the properties an object must have: { name: string; age: number }.
   // WHAT IS A TYPE ASSERTION? `value as Type` tells the compiler "trust me, it is this type" (no runtime change).
   // WHAT IS TYPE INFERENCE? TS works out the type from the value, so you often don't write it.
   export {};

   // ---- Easy ----
  const user: { name: string; age: number } = { name: "Sam", age: 30 }; // inline object type
  console.log(user.name, user.age);

  let inferred = "abc"; // inferred as string
 console.log(typeof inferred);
  // inferred = 5; // Error: inferred type is string

  // ---- Medium ----
  type Product = { id: number; title: string; price?: number; readonly sku: string };
  const p: Product = { id: 1, title: "Pen", sku: "P-1" }; // price is optional
  // p.sku = "x"; // Error: readonly property
  console.log(p);

  const input: unknown = "text";
  console.log((input as string).length); // assertion: treat unknown as string
  const el = <string>"angle-bracket style"; // older assertion syntax (not allowed in .tsx files)
  console.log(el);

  // ---- Tricky ----
  // Index signature: any number of keys of one type
  const scores: { [name: string]: number } = { a: 1, b: 2 };
  scores.c = 3;
  console.log(scores);
  const lookup: Record<string, number> = { x: 1 }; // Record<K, V> is the shorter form
  console.log(lookup);

 // Excess property check on object literals
  // const bad: Product = { id: 1, title: "x", sku: "s", extra: true }; // Error
  const withExtra = { id: 1, title: "x", sku: "s", extra: true };
  const ok: Product = withExtra; // allowed: not a fresh literal
  console.log(ok);

  // Assertion does NOT convert values, it only silences the compiler
  const num = "123" as unknown as number; // forced assertion
  console.log(typeof num); // still "string" at runtime!

  // ---- Difficult ----
 // EXAMPLE 1: Non-null assertion !
  // Step 1: maybe is a string or undefined. TypeScript will not let us use .length directly.
  // Step 2: the ! after maybe tells TypeScript: "trust me, it is not undefined".
 // Step 3: it is only a promise. There is no real check. If it were undefined, the code would crash.
  // Step 4: here maybe is "x", so length is 1.
  const maybe: string | undefined = "x" as string | undefined;
  console.log(maybe!.length); // ! removes undefined/null from the type (no runtime check)

  // EXAMPLE 2: const assertion (as const)
  // `as const` means: lock this object. Fields become readonly and keep their exact values.
  // Step 1: without it, env would be just string. With it, env is exactly "qa" and retries is exactly 3.
  // Step 2: typeof cfg.env means "the type of that value", so Env is "qa".
  // Step 3: e can only be "qa".
  const cfg = { env: "qa", retries: 3 } as const;
  type Env = typeof cfg.env; // "qa"
  const e: Env = "qa";
  console.log(e);

  // EXAMPLE 3: keyof, typeof and indexed access types
  // Hard words:
  //   typeof cfg     -> the type of the variable cfg.
  //   keyof X        -> all the property names of X, as a union of text.
  //   X["name"]      -> the type of one property of X (indexed access).
 // Step 1: keyof typeof cfg gives "env" | "retries".
  // Step 2: (typeof cfg)["retries"] gives the type of retries, which is 3.
  // Step 3: k can be only "env" or "retries". r can be only 3.
  type CfgKeys = keyof typeof cfg; // "env" | "retries"
  type Retries = (typeof cfg)["retries"]; // 3
  const k: CfgKeys = "env";
  const r: Retries = 3;
  console.log(k, r); // env 3

  // EXAMPLE 4: Optional chaining with object types
  // ?. means: if the left side is missing, stop and give undefined (no crash).
  // Step 1: o is empty, so o.customer is undefined.
  // Step 2: o.customer?.address?.city stops and gives undefined.
  // Step 3: ?? gives a backup value when the left side is undefined. So it prints "unknown".
  type Order = { customer?: { address?: { city: string } } };
  const o: Order = {};
  console.log(o.customer?.address?.city ?? "unknown");

  // EXAMPLE 5: Utility types build new object types
  // Utility types are ready-made helpers that change an existing type. Product is defined above.
  //   Partial<T>     -> same type, but every field becomes optional.
  //   Pick<T, keys>  -> a new type with only the fields you choose.
  //   Omit<T, keys>  -> a new type with everything except the fields you name.
  // Step 1: pp can be {} because all fields are optional.
  // Step 2: t has only title.
  // Step 3: n has everything except sku, so id and title are enough.
  type PartialProduct = Partial<Product>; // all optional
  type TitleOnly = Pick<Product, "title">; // choose keys
  type NoSku = Omit<Product, "sku">; // remove keys
  const pp: PartialProduct = {};
  const t: TitleOnly = { title: "Pen" };
 const n: NoSku = { id: 2, title: "Book" };
 console.log(pp, t, n);

