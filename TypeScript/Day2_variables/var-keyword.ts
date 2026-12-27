   // Day 2 - var keyword
   // Run: npx tsx Day2_variables/var-keyword.ts
   export {};

   // ---- Easy ----
   var city: string = "Pune"; // var declares a variable with an optional type annotation
   console.log(city);
   city = "Mumbai"; // var can be reassigned
   console.log(city);

  // ---- Medium ----
  var city: string = "Delhi"; // var allows redeclaration in the same scope (let/const do not)
 console.log(city);

  function scopeDemo(): void {
    if (true) {
      var inside: number = 10; // var ignores block scope ({ })
    }
    console.log(inside); // 10 -> still visible outside the if block
  }
  scopeDemo();

  // ---- Tricky ----
  function hoistDemo(): void {
    console.log(hoisted); // undefined (declaration is hoisted, value is not)
    var hoisted: number | undefined = 5; // union with undefined because it exists before assignment
    console.log(hoisted); // 5
  }
  hoistDemo();

  // var is function scoped: it is NOT visible outside the function
  function onlyHere(): void {
    var secret: string = "hidden";
    console.log(secret);
  }
  onlyHere();
 // console.log(secret); // Error: Cannot find name 'secret'

  // ---- Difficult ----
  // Classic loop-closure bug: all callbacks share the same var i
  // EXAMPLE 1: the bug
  // A closure is a function that remembers the variables around it.
  // Step 1: var makes only ONE i for the whole loop. It is shared.
  // Step 2: The loop saves 3 functions. All of them point to that same i.
  // Step 3: The loop ends when i becomes 3.
  // Step 4: Now we call the functions. Each one reads i, which is 3.
  // So it prints [3, 3, 3].
  const fns: Array<() => number> = [];
  for (var i = 0; i < 3; i++) {
    fns.push(() => i);
  }
  console.log(fns.map((f) => f())); // [3, 3, 3] -> shared variable, loop already finished

  // Fix 1: use let (new binding each iteration)
  // EXAMPLE 2: fix with let
  // let makes a new copy of j in every round. Each function keeps its own copy.
  // So it prints [0, 1, 2].
  const fixed: Array<() => number> = [];
  for (let j = 0; j < 3; j++) {
    fixed.push(() => j);
  }
  console.log(fixed.map((f) => f())); // [0, 1, 2]

  // Fix 2: use an IIFE to capture the value
  // EXAMPLE 3: fix with an IIFE
  // IIFE means "Immediately Invoked Function Expression". It is a function that runs right where you write it.
  // Step 1: In each round, we call a small function at once and give it the current k.
  // Step 2: The function keeps that value in its own parameter n.
  // Step 3: The saved function returns n, which is a private copy. It never changes.
  // So it prints [0, 1, 2].
  const iife: Array<() => number> = [];
  for (var k = 0; k < 3; k++) {
   ((n: number) => iife.push(() => n))(k);
  }
  console.log(iife.map((f) => f())); // [0, 1, 2]

