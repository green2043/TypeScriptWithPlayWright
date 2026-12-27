   // Day 4 - Nullish coalescing (??) and optional chaining (?.)
   // Run: npx tsx Day4_operators/nullish-optional-chaining.ts
   export {};

   // ---- Easy ----
   const name1: string | null = null;
   console.log(name1 ?? "Guest"); // ?? uses the right side only for null or undefined -> "Guest"

   const user: { name: string; address?: { city: string } } = { name: "Sam" };
  console.log(user.address?.city); // ?. stops and returns undefined if address is missing

  // ---- Medium ----
  const count: number = 0;
  console.log(count || 10); // || treats 0 as missing -> 10
  console.log(count ?? 10); // ?? keeps 0 -> 0
  const emptyStr: string = "";
  console.log(emptyStr ?? "empty", emptyStr || "empty"); // "" stays with ??, replaced with ||

  const withCity = { name: "Ann", address: { city: "Pune" } };
  console.log(withCity.address?.city); // value exists -> "Pune"

  // ---- Tricky ----
  // Optional chaining on methods and arrays
  const maybeFn = (): (() => string) | undefined => undefined;
  console.log(maybeFn()?.()); // calls only if the function exists -> undefined
  const maybeList = (): number[] | undefined => undefined;
  console.log(maybeList()?.[0]); // safe index access -> undefined
  console.log(maybeList()?.length ?? 0); // combine ?. and ?? for a safe default -> 0

  // Short circuit: the whole chain stops at the first null/undefined
  let calls = 0;
  const obj: { a?: { b: number } } = {};
  console.log(obj.a?.b, ++calls); // the chain is skipped, but ++calls still runs separately

  // ---- Difficult ----
  // EXAMPLE 1: Mixing ?? with || needs brackets.
  // TypeScript gives an error if you write "a ?? b || c" without brackets.
  // Step 1: (v ?? 5): v is null, so we get 5.
  // Step 2: 5 || 7: 5 is truthy, so we get 5.
  // So it prints: 5
  const v: number | null = null;
  const w = (v ?? 5) || 7; // parentheses are mandatory here
  console.log(w);

  // EXAMPLE 2: Read deep inside data safely.
  // "?." means: if the thing before it is missing, stop and give undefined (no crash).
  // "?? 'No title'" means: if the result is undefined, use this text instead.
  // resp has data, items and a first item, so it prints: First
  // empty has no data. "?." stops at once, then ?? gives: No title
  type Resp = { data?: { items?: { title: string }[] } };
  const resp: Resp = { data: { items: [{ title: "First" }] } };
  console.log(resp.data?.items?.[0]?.title ?? "No title"); // "First"
  const empty: Resp = {};
  console.log(empty.data?.items?.[0]?.title ?? "No title"); // "No title"

  // EXAMPLE 3: Non-null assertion (the "!" after a name).
  // It tells TypeScript: "I promise this is not undefined." TS stops warning.
  // It does NOT check anything when the code runs. If you are wrong, it crashes.
  // Here maybe is "text", so maybe!.length prints: 4
  const maybe: string | undefined = "text";
  console.log(maybe!.length);


