   // Day 2 - Scope, hoisting and naming rules
   // Run: npx tsx Day2_variables/scope-hoisting-naming.ts
   export {};

   // ---- Easy ----
   const globalMsg: string = "visible everywhere in this file"; // module/global scope
   function show(): void {
     const local: string = "visible only inside show()"; // function scope
     console.log(globalMsg, local);
  }
  show();

  // Naming rules: letters, digits, _ and $; cannot start with a digit; case sensitive
  let _private = 1, $money = 2, userName = "a", UserName = "b"; // userName and UserName are different
  console.log(_private, $money, userName, UserName);
  // let 1abc = 1; // Error: cannot start with a digit
  // let let = 1; // Error: reserved keyword

  // ---- Medium ----
 // Scope chain: inner scope can read outer variables, not the other way round
  const outer: number = 1;
  function a(): void {
    const mid: number = 2;
    function b(): void {
      const inner: number = 3;
      console.log(outer + mid + inner); // 6
    }
    b();
  }
  a();

  // Block scope with let/const
  if (true) {
    let blockLet: number = 1;
    console.log(blockLet);
  }
  // console.log(blockLet); // Error

  // ---- Tricky ----
  // Function declarations are hoisted completely, function expressions are not
  console.log(hoistedFn()); // works
  function hoistedFn(): string { return "declaration is hoisted"; }

  // const notHoisted = () => 1; must be defined before use
  const expr = (): string => "expression";
  console.log(expr());

  // Shadowing: inner variable hides the outer one with the same name
  const x: number = 10;
  function shadow(): void {
    const x: number = 20; // new variable, outer x is untouched
    console.log(x);
  }
  shadow();
  console.log(x);

  // ---- Difficult ----
  // Closures remember the scope where they were created
  // EXAMPLE 1: closure
  // Scope means the area where a variable can be seen.
  // A closure is a function that remembers the variables from where it was made.
  // Step 1: makeAdder(5) returns a new function. That function remembers n = 5.
  // Step 2: We store it in add5.
  // Step 3: add5(3) adds the remembered 5 and the new 3. It prints 8.
  const makeAdder = (n: number) => (m: number): number => n + m;
  const add5 = makeAdder(5);
  console.log(add5(3)); // 8

  // IIFE creates a private scope
  // EXAMPLE 2: IIFE
  // IIFE means "Immediately Invoked Function Expression". It is a function that runs right away.
  // Step 1: The function runs once, at once. It makes a variable hidden = 0.
  // Step 2: It returns an object with one method, inc.
  // Step 3: Outside code cannot touch hidden. Only inc can change it.
  // Step 4: inc() gives 1, then inc() gives 2. So it prints 1 2.
  const counter = (() => {
    let hidden: number = 0; // not reachable from outside
    return { inc: (): number => ++hidden };
  })();
  console.log(counter.inc(), counter.inc()); // 1 2

  // EXAMPLE 3: globalThis
  // globalThis is one big shared object that the whole program can reach.
  // Step 1: We add a property sharedValue = 42 to it.
 // Step 2: We read it back. It prints 42.
  // ("as any" just tells TypeScript to not complain about the new property.)
  // globalThis: global object; var at the top of a script file may attach to it, let/const do not
  (globalThis as any).sharedValue = 42;
  console.log((globalThis as any).sharedValue);
