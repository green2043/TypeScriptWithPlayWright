   // Day 4 - Type operators: typeof, instanceof, in, keyof, as
   // Run: npx tsx Day4_operators/type-operators.ts
   export {};

   // ---- Easy ----
   console.log(typeof 42); // typeof returns the type name as a string -> "number"
   console.log(typeof "hi", typeof true, typeof undefined); // string boolean undefined
   console.log([] instanceof Array); // instanceof checks if an object is made from a class -> true

  // ---- Medium ----
  console.log(typeof null); // "object" (a well-known JS quirk)
 console.log(typeof [], Array.isArray([])); // arrays are "object", use Array.isArray
  console.log(typeof (() => 1)); // functions give "function"
  console.log(new Date() instanceof Date); // true

 // ---- Tricky ----
  // typeof narrows types inside conditions
  const show = (v: string | number): string =>
    typeof v === "string" ? v.toUpperCase() : v.toFixed(2);
  console.log(show("abc"), show(3));

 // instanceof narrows class types
  class Dog { bark() { return "woof"; } }
  class Cat { meow() { return "meow"; } }
  const speak = (p: Dog | Cat): string => (p instanceof Dog ? p.bark() : p.meow());
  console.log(speak(new Dog()), speak(new Cat()));

  // ---- Difficult ----
  // EXAMPLE 1: "in" checks if an object has a property name.
  // A property is a named value inside an object, like wheels.
  // Car | Boat means the value is either a Car or a Boat.
  // If "wheels" is in v, TS knows it is a Car. Else it is a Boat.
  // So it prints: car 4 boat 2
  type Car = { wheels: number };
  type Boat = { sails: number };
 const info = (v: Car | Boat): string => ("wheels" in v ? `car ${v.wheels}` : `boat ${v.sails}`);
  console.log(info({ wheels: 4 }), info({ sails: 2 }));

  // EXAMPLE 2: typeof and keyof used for TYPES (not values).
  // Step 1: "typeof config" makes a type from the shape of the config value.
  // Step 2: "keyof Config" makes a type of its key names: "url" | "retries".
  // Step 3: read only accepts those two names, so a wrong name is a TS error.
  // read("retries") gives 3, so it prints: 3
  const config = { url: "x", retries: 3 };
  type Config = typeof config; // type taken from a value
  type ConfigKey = keyof Config; // "url" | "retries"
  const read = (k: ConfigKey): string | number => config[k];
  console.log(read("retries"));

  // EXAMPLE 3: "as" and "as const".
  // "as string" tells TS: "treat this as a string". It does not change the value.
  // input is "text", so .length prints: 4
  // "as const" makes the array read-only and keeps exact words "dev" and "qa".
  // (typeof modes)[number] means "any item of modes", so Mode is "dev" | "qa".
  // m is "qa", so it prints: qa
  const input: unknown = "text";
  console.log((input as string).length);
  const modes = ["dev", "qa"] as const; // readonly tuple of literal types
  type Mode = (typeof modes)[number]; // "dev" | "qa"
  const m: Mode = "qa";
  console.log(m);

