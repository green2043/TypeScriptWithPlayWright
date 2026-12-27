   // Day 2 - let keyword
   // Run: npx tsx Day2_variables/let-keyword.ts
   export {};

   // ---- Easy ----
   let count: number = 1; // let declares a reassignable variable
   count = 2; // reassigning is allowed
   console.log(count);

  let later: string; // declaration without a value is allowed
  later = "assigned afterwards"; // assign it later
  console.log(later);

  // ---- Medium ----
  {
    let blockOnly: number = 99; // let is block scoped
    console.log(blockOnly);
  }
  // console.log(blockOnly); // Error: not visible outside the block

  // let cannot be redeclared in the same scope
  // let count: number = 5; // Error: Cannot redeclare block-scoped variable

  let value: number = 1;
  {
    let value: number = 100; // shadowing: a new variable inside the block
    console.log("inner", value);
  }
  console.log("outer", value); // outer stays 1

  // ---- Tricky ----
  // Temporal Dead Zone: let exists but cannot be used before its declaration
  function tdz(): void {
    try {
      // console.log(x); // compile error in TS; at runtime a ReferenceError
      const read = new Function("console.log(x); let x = 1;"); // shows the runtime error
      read();
    } catch (e) {
      console.log((e as Error).name); // ReferenceError
    }
  }
  tdz();

  // Variable with no initial value is undefined; TS needs a union to allow it
  let maybe: string | undefined;
  console.log(maybe); // undefined

  // ---- Difficult ----
  // let gives a fresh binding for each loop iteration, so closures work
  // EXAMPLE 1: let in a loop
  // A closure is a function that remembers the variables around it, even later.
  // Step 1: The loop runs 3 times. Each time it saves a small function: () => i.
  // Step 2: With let, every round gets its own new copy of i (0, then 1, then 2).
  // Step 3: Each saved function remembers its own copy.
 // Step 4: Calling them later prints [0, 1, 2].
  const fns: Array<() => number> = [];
  for (let i = 0; i < 3; i++) fns.push(() => i);
  console.log(fns.map((f) => f())); // [0, 1, 2]

  // Closure keeps its own private let variable (counter pattern)
  // EXAMPLE 2: counter
  // Step 1: makeCounter makes a variable c (starts at 0) and returns a small function.
  // Step 2: That function adds 1 to c each time you call it. ++c means "add 1, then give the value".
  // Step 3: c1 and c2 are two separate counters. Each has its own c.
 // Step 4: c1() gives 1, c1() gives 2, c2() gives 1. So it prints 1 2 1.
  const makeCounter = (): (() => number) => {
    let c: number = 0;
    return () => ++c;
  };
  const c1 = makeCounter();
  const c2 = makeCounter();
  console.log(c1(), c1(), c2()); // 1 2 1 -> each counter has its own state

  // Narrowing with let: the type changes as the value changes
  // EXAMPLE 3: narrowing
  // Narrowing means TypeScript works out the exact type from the value you just gave.
  // Step 1: v can be a string or a number. First we put "text" in it.
  // Step 2: TypeScript now knows v is a string, so toUpperCase() is allowed. It prints TEXT.
  // Step 3: Then we put 42 in it. Now v is a number, so toFixed(1) is allowed. It prints 42.0.
  let v: string | number = "text";
  console.log(v.toUpperCase()); // TS narrows to string here
  v = 42;
  console.log(v.toFixed(1)); // narrowed to number

