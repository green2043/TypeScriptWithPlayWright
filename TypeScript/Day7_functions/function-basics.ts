   // Day 7 - Function basics: declaration, expression, arrow function
   // Run: npx tsx Day7_functions/function-basics.ts
   // WHAT IS A FUNCTION? A block of code with a name that you can run again and again.
   // Parts: name, parameters (inputs), body (the code), return value (output).
   // WHAT IS =>? The arrow: a short way to write a function.
   export {};

   // ---- Easy ----
   function add(a: number, b: number): number { // a, b = parameters; `: number` after () = return type
    return a + b; // return sends the result back
  }
  console.log(add(2, 3)); // 2 and 3 are the arguments (the real values you pass)

  function sayHi(): void { console.log("Hi!"); } // no parameters, returns nothing
  sayHi();

 // ---- Medium ----
  const multiply = function (a: number, b: number): number { return a * b; }; // function expression: stored in a variable
  const square = (n: number): number => { return n * n; }; // arrow function with a body
 const cube = (n: number): number => n * n * n; // one expression: no { } and no return needed
  const getPi = (): number => 3.14; // no parameters: empty ( )
  console.log(multiply(2, 3), square(4), cube(2), getPi());

  const greet = (name: string) => `Hello, ${name}`; // TypeScript can work out the return type itself (inference)
  console.log(greet("Sam"));

  // ---- Tricky ----
  // Hoisting: a function DECLARATION can be called before it is written
  console.log(early(2)); // works
  function early(n: number): number { return n * 10; }
  // A function EXPRESSION or arrow function cannot (the variable is not ready yet)
  // console.log(later(2)); // Error
  const later = (n: number): number => n * 10;
  console.log(later(2));

  // Returning an object from an arrow function: wrap {} in ()
  const makeUser = (name: string) => ({ name, active: true }); // without (), {} is seen as a code block
  console.log(makeUser("Ann"));

  // A function with no return gives undefined
  const noReturn = (): void => { /* nothing */ };
  console.log(noReturn()); // undefined

  // ---- Difficult ----
  // EXAMPLE 1: Functions are values (you can store them, pass them, return them)
  // Step 1: put functions in an object.
  // Step 2: call one by its name.
  const calc = {
    add: (a: number, b: number): number => a + b,
    sub: (a: number, b: number): number => a - b,
  };
  console.log(calc.add(5, 2), calc.sub(5, 2)); // 7 3

  // EXAMPLE 2: `this` in a normal function and in an arrow function
  // Step 1: a normal function gets its own `this` (the object before the dot).
  // Step 2: an arrow function does NOT have its own `this`. It uses the `this` from the place where it was written.
  // Step 3: so inside a method, use the arrow function when you want to keep the same `this`.
  const timer = {
    label: "timer1",
    normal() { return this.label; }, // this = timer
    later() { return [1].map(() => this.label)[0]; }, // arrow keeps this = timer
  };
  console.log(timer.normal(), timer.later()); // timer1 timer1

  // EXAMPLE 3: Method with a function that returns a function
  // Step 1: makeMultiplier(3) returns a NEW function that multiplies by 3.
  // Step 2: we store it in `triple` and call it later.
  const makeMultiplier = (factor: number) => (n: number): number => n * factor;
  const triple = makeMultiplier(3);
  console.log(triple(5)); // 15

  // EXAMPLE 4: Parameter types are checked
  // add("2", 3); // Error: a string is not a number. TypeScript catches this before you run the code.
  // add(1); // Error: expected 2 arguments
  // add(1, 2, 3); // Error: too many arguments (plain JavaScript would ignore them)

