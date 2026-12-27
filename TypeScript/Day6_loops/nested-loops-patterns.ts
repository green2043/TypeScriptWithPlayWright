   // Day 6 - Nested loops and patterns
   // Run: npx tsx Day6_loops/nested-loops-patterns.ts
   // WHAT IS A NESTED LOOP? A loop inside another loop.
   // The inner loop runs fully for EVERY round of the outer loop.
   // Example: outer 3 rounds x inner 4 rounds = 12 runs of the inner body.
   export {};

   // ---- Easy ----
   for (let r = 1; r <= 2; r++) {
    for (let c = 1; c <= 3; c++) console.log(`row ${r}, column ${c}`); // 2 x 3 = 6 lines
  }

  // ---- Medium ----
  // Multiplication table
  for (let i = 1; i <= 10; i++) console.log(`5 x ${i} = ${5 * i}`);

  // Build one line of stars with string repeat
  for (let i = 1; i <= 3; i++) console.log("*".repeat(i)); // * ** ***

  // ---- Tricky ----
  // Build a text row by adding to a string inside the inner loop, then print once per row
  for (let r = 1; r <= 3; r++) {
    let line: string = "";
    for (let c = 1; c <= 3; c++) line += `${r * c}\t`; // \t is a tab space
    console.log(line);
  }
  // Use different variable names (i, j) in nested loops. Reusing the same name makes bugs.

  // ---- Difficult ----
  // EXAMPLE 1: Number triangle
  // Step 1: the outer loop picks the row number (1 to 4).
  // Step 2: the inner loop prints numbers 1 up to the row number.
  for (let row = 1; row <= 4; row++) {
    let text: string = "";
    for (let n = 1; n <= row; n++) text += n + " ";
    console.log(text.trim());
  }

  // EXAMPLE 2: Pyramid of stars
  // Step 1: each row needs spaces first (to centre it), then stars.
  // Step 2: spaces = total rows - current row. stars = 2 * row - 1.
  const rows: number = 4;
  for (let r = 1; r <= rows; r++) {
    console.log(" ".repeat(rows - r) + "*".repeat(2 * r - 1));
  }

  // EXAMPLE 3: Find all pairs that add up to 10
  // Step 1: the outer loop picks the first number.
  // Step 2: the inner loop starts AFTER it (j = i + 1), so we never pair a number with itself or [unclear]
  const list: number[] = [2, 8, 3, 7, 5, 5];
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      if (list[i] + list[j] === 10) console.log(`${list[i]} + ${list[j]}`);
    }
  }

  // EXAMPLE 4: Loop over a 2D array (a table)
  // Step 1: grid[r] is one row (an array).
  // Step 2: grid[r][c] is one cell in that row.
  const grid: number[][] = [[1, 2, 3], [4, 5, 6]];
  let total: number = 0;
  for (const row of grid) for (const cell of row) total += cell;
  console.log("grid total:", total); // 21

  // EXAMPLE 5: Bubble sort (simple sorting idea)
  // Step 1: compare each pair of neighbours.
  // Step 2: if the left one is bigger, swap them. The biggest number moves to the end.
  // Step 3: repeat this for every round, so everything ends up in order.
  const data: number[] = [5, 1, 4, 2];
  for (let i = 0; i < data.length - 1; i++) {
    for (let j = 0; j < data.length - 1 - i; j++) {
      if (data[j] > data[j + 1]) [data[j], data[j + 1]] = [data[j + 1], data[j]]; // swap
    }
  }
  console.log(data); // [1,2,4,5]

