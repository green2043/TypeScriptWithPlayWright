   // Day 5 - Truthy / falsy and type narrowing
   // Run: npx tsx Day5_conditionals/truthy-falsy-narrowing.ts
   // WHAT IS TRUTHY / FALSY? When a value is used in a condition, JavaScript treats it as true or false.
   //   Falsy (act like false): false, 0, -0, 0n, "", null, undefined, NaN
   //   Truthy: everything else (including "0", "false", [], {})
   // WHAT IS NARROWING? Inside an if, TypeScript makes a wide type smaller (string | number -> string).
   export {};

   // ---- Easy ----
  const values: unknown[] = [0, 1, "", "hi", null, undefined, NaN, [], {}];
  for (const v of values) console.log(JSON.stringify(v), "->", v ? "truthy" : "falsy");

  // ---- Medium ----
  console.log(Boolean("0"), Boolean(0)); // true false: the TEXT "0" is truthy, the NUMBER 0 is [unclear]
  const t: string = "text", e: string = "", arr: number[] = [];
  console.log(!!t, !!e, !!arr); // !! turns any value into true or false

  // typeof narrowing
  const show = (v: string | number): string => (typeof v === "string" ? v.toUpperCase() : v.toFixed(1));
  console.log(show("a"), show(2));

  // ---- Tricky ----
  // Checking "if (x)" is wrong when 0 or "" is a valid value
  const count: number = 0;
  if (count) console.log("has count"); else console.log("0 is falsy, so this prints");
  if (count !== undefined) console.log("better check: 0 is allowed"); // check exactly what you mean

  // Empty array and object are truthy
  const list: number[] = [];
  console.log(list ? "array is truthy" : "falsy", list.length ? "has items" : "empty");

  // null vs undefined check: == null covers both (the only good use of ==)
  const maybe: string | null | undefined = undefined as string | null | undefined;
  console.log(maybe == null ? "null or undefined" : maybe);

 // ---- Difficult ----
  // EXAMPLE 1: instanceof narrowing (for classes)
  // Step 1: Dog and Cat are different classes.
  // Step 2: `p instanceof Dog` is true only for dogs, so TypeScript knows p is a Dog inside the if.
  class Dog { bark(): string { return "woof"; } }
  class Cat { meow(): string { return "meow"; } }
  const speak = (p: Dog | Cat): string => (p instanceof Dog ? p.bark() : p.meow());
  console.log(speak(new Dog()), speak(new Cat()));

  // EXAMPLE 2: `in` narrowing (check if a property exists)
  // Step 1: Car has wheels, Boat has sails.
  // Step 2: `"wheels" in v` tells TypeScript that v is a Car.
  type Car = { wheels: number };
  type Boat = { sails: number };
  const info = (v: Car | Boat): string => ("wheels" in v ? `car ${v.wheels}` : `boat ${v.sails}`);
  console.log(info({ wheels: 4 }), info({ sails: 2 }));

  // EXAMPLE 3: Remove null and undefined with a truthy check
  // Step 1: filter(Boolean) removes all falsy values at runtime.
  // Step 2: TypeScript does not narrow it by itself, so we write a type guard.
  // Step 3: `x is string` tells TypeScript: "when this gives true, x is a string".
  const raw: (string | null | undefined)[] = ["a", null, "b", undefined];
  const clean: string[] = raw.filter((x): x is string => Boolean(x));
  console.log(clean); // ["a","b"]

  // EXAMPLE 4: Equality narrowing and discriminated unions
  // Step 1: each object has a `type` field with fixed text.
  // Step 2: checking the field tells TypeScript which object it is.
  type Ok = { type: "ok"; data: string };
  type Err = { type: "err"; message: string };
 const handle = (r: Ok | Err): string => (r.type === "ok" ? r.data : r.message);
  console.log(handle({ type: "ok", data: "done" }), handle({ type: "err", message: "failed" }));
  // EXAMPLE 5: Narrowing is lost inside callbacks for changing variables
  // Step 1: TypeScript checks `id` is a string right now.
  // Step 2: with `const`, the value cannot change, so narrowing is kept inside the function.
  const id: string | undefined = "A1" as string | undefined;
  if (id) {
    [1].forEach(() => console.log(id.toUpperCase())); // OK because id is const
  }

