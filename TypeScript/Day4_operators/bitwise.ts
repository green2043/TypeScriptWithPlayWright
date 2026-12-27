   // Day 4 - Bitwise operators: & | ^ ~ << >> >>>
   // Run: npx tsx Day4_operators/bitwise.ts
   export {};

   // ---- Easy ----
   // Bitwise operators work on the binary form of integers
   console.log((5).toString(2)); // 101 is 5 in binary
   console.log(5 & 3); // & AND: bit is 1 only if both are 1 (101 & 011) -> 1
  console.log(5 | 3); // | OR: bit is 1 if either is 1 (101 | 011) -> 7
 console.log(5 ^ 3); // ^ XOR: bit is 1 if the bits differ (101 ^ 011) -> 6

  // ---- Medium ----
  console.log(~5); // ~ NOT flips all bits -> -(n + 1) = -6
  console.log(5 << 1); // << shifts left, same as multiply by 2 -> 10
  console.log(20 >> 2); // >> shifts right, same as divide by 4 (integer) -> 5
  console.log(7 & 1 ? "odd" : "even"); // & 1 checks the last bit for odd/even

  // ---- Tricky ----
  console.log(-8 >> 1); // >> keeps the sign -> -4
  console.log(-8 >>> 28); // >>> fills with zeros (unsigned shift) -> 15
  console.log(~~7.9); // double NOT truncates decimals -> 7
  console.log(7.9 | 0); // OR 0 also truncates -> 7
  console.log(2 ** 32 | 0); // numbers are converted to 32-bit integers -> 0

  // ---- Difficult ----
  // EXAMPLE 1: Permission flags using bits.
  // A bit is one 0 or 1 in a binary number. Each flag uses its own bit.
  // "<<" moves 1 to the left: 1<<0 = 001, 1<<1 = 010, 1<<2 = 100.
  // "|" (OR) joins flags. "&" (AND) checks a flag. "~" flips all bits.
  // Step 1: READ | WRITE = 001 | 010 = 011.
  // Step 2: 011 & WRITE(010) = 010, not zero -> prints "can write".
  // Step 3: add EXEC: 011 | 100 = 111.
  // Step 4: remove WRITE: ~WRITE = ...101, and 111 & 101 = 101.
  // So it prints: 101
  const READ = 1 << 0; // 001
  const WRITE = 1 << 1; // 010
  const EXEC = 1 << 2; // 100
  let perms: number = READ | WRITE; // combine flags with |
  console.log(perms & WRITE ? "can write" : "no write"); // test a flag with &
  perms |= EXEC; // add a flag
  perms &= ~WRITE; // remove a flag using & and ~
  console.log(perms.toString(2).padStart(3, "0")); // 101

  // EXAMPLE 2: Swap two numbers with XOR.
  // XOR (^) gives 1 when two bits are different, 0 when same.
  // Trick: doing XOR with the same number twice brings you back.
  // Step 1: x = 4 ^ 9 (x now holds a mix of both).
  // Step 2: y = 9 ^ mix = 4 (the mix gives back the old x).
  // Step 3: x = mix ^ 4 = 9 (the mix gives back the old y).
  // So it prints: 9 4
  let x: number = 4, y: number = 9;
  x ^= y; y ^= x; x ^= y;
  console.log(x, y); // 9 4

  // EXAMPLE 3: Is a number a power of two (1, 2, 4, 8, 16...)?
  // A power of two has exactly one 1 bit. 16 = 10000, and 15 = 01111.
  // 16 & 15 = 00000 = 0, so the answer is true.
  // 18 = 10010 and 17 = 10001. 18 & 17 = 10000, not 0, so false.
  // So it prints: true false
  const isPow2 = (n: number): boolean => n > 0 && (n & (n - 1)) === 0;
  console.log(isPow2(16), isPow2(18)); // true false

  // EXAMPLE 4: Count how many bits are 1 (Brian Kernighan's trick).
  // "n &= n - 1" removes the right-most 1 bit each time.
  // Start: 10110 (three 1s).
 // Round 1: 10110 & 10101 = 10100, c = 1.
  // Round 2: 10100 & 10011 = 10000, c = 2.
  // Round 3: 10000 & 01111 = 00000, c = 3. Now n is 0, so the loop stops.
  // (0b10110 is just binary notation for 22.) So it prints: 3
  const countBits = (n: number): number => { let c = 0; while (n) { n &= n - 1; c++; } return c; };
  console.log(countBits(0b10110)); // 3

