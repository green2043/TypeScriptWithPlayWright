   // Day 6 - break, continue and labels
   // Run: npx tsx Day6_loops/break-continue-labels.ts
   // WHAT IS break?    Stops the whole loop right now.
   // WHAT IS continue? Skips the rest of this round and goes to the next round.
   // WHAT IS a label?  A name placed before a loop (like outer:) so break/continue can target that loop.
   export {};

   // ---- Easy ----
   for (let i = 1; i <= 5; i++) {
    if (i === 3) break; // stop at 3
    console.log("break demo", i); // 1, 2
  }
  for (let i = 1; i <= 5; i++) {
    if (i === 3) continue; // skip 3 only
    console.log("continue demo", i); // 1, 2, 4, 5
  }

  // ---- Medium ----
  const names: string[] = ["Ann", "Sam", "Raj"];
  for (const n of names) {
    if (n === "Sam") { console.log("found Sam"); break; } // stop searching once found
  }
  for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) continue; // skip even numbers
    console.log("odd", i);
  }

  // ---- Tricky ----
  // break only leaves the NEAREST (inner) loop
  for (let i = 1; i <= 2; i++) {
    for (let j = 1; j <= 3; j++) {
      if (j === 2) break; // stops only the inner loop
      console.log(`i=${i}, j=${j}`);
    }
  }

  // forEach cannot use break or continue. Use for...of, or `return` to skip one item.
  [1, 2, 3].forEach((n) => {
    if (n === 2) return; // acts like continue
    console.log("forEach", n);
  });

  // ---- Difficult ----
  // EXAMPLE 1: Break out of BOTH loops using a label
  // Step 1: put a name (outer:) before the outer loop.
  // Step 2: `break outer` stops the outer loop, so both loops end.
  outer: for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
      if (i * j === 4) {
        console.log("stop at", i, j); // i=2, j=2
        break outer;
      }
    }
  }

  // EXAMPLE 2: continue with a label
  // Step 1: `continue outer` skips the rest of the inner loop and starts the next round of the OUTER loop.
  rows: for (let r = 1; r <= 3; r++) {
    for (let c = 1; c <= 3; c++) {
      if (c === 2) continue rows; // jump to the next row
      console.log(`r${r}c${c}`);
    }
  }

  // EXAMPLE 3: Search a 2D table and return early
  // Step 1: a function can `return` from inside nested loops. This is often clearer than a label.
  const grid: number[][] = [[1, 2], [3, 4], [5, 6]];
  const find = (target: number): [number, number] | null => {
    for (let r = 0; r < grid.length; r++) {
      const row = grid[r];
      if (!row) continue;
      for (let c = 0; c < row.length; c++) {
        if (row[c] === target) return [r, c]; // leaves both loops and the function
      }
    }
    return null; // not found
  };
  console.log(find(4), find(9)); // [1,1] null

  // EXAMPLE 4: Loop with break to find the first match
  // Step 1: array.find does this job without writing the loop yourself.
  const firstBig = [3, 8, 12, 5].find((n) => n > 10);
  console.log(firstBig); // 12
