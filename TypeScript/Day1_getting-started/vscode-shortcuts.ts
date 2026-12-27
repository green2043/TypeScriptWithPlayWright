  // Day 1 - VS Code shortcuts (Windows) - practice file
   // Run: npx tsx Day1_getting-started/vscode-shortcuts.ts
   // Mac: use Cmd instead of Ctrl, and Option instead of Alt.
   // Tip: Ctrl + K, Ctrl + S opens the full shortcut list. Ctrl + Shift + P opens the Command Palette (search any command).
   //
   // GENERAL
   //   Ctrl + Shift + P         Command Palette (run any command)
   //   Ctrl + P                 Quick open a file by name
   //   Ctrl + ,                 Open Settings
  //   Ctrl + B                 Show / hide the side bar
  //   Ctrl + `                 Show / hide the terminal
  //   Ctrl + Shift + `         New terminal
  //   Ctrl + Shift + E         Explorer     | Ctrl + Shift + F Search in all files
  //   Ctrl + Shift + X         Extensions   | Ctrl + Shift + G Source control (Git)
  //   Ctrl + W                 Close the current file
  //   Ctrl + Tab               Switch between open files
  //   Ctrl + \                 Split the editor
  //   F11                      Full screen  | Ctrl + K, Z Zen mode
  //
  // EDITING
  //   Ctrl + C / X / V         Copy / cut / paste (cut with no selection = cut the whole line)
  //   Ctrl + Z / Ctrl + Y      Undo / redo
  //   Ctrl + S                 Save         | Ctrl + K, S Save all
  //   Ctrl + /                 Comment or uncomment line
  //   Alt + Up / Down          Move the line up / down
  //   Shift + Alt + Up / Down  Copy the line up / down
  //   Ctrl + Shift + K         Delete the line
  //   Ctrl + Enter             Insert a new line below
  //   Ctrl + Shift + Enter     Insert a new line above
  //   Ctrl + ] / Ctrl + [      Indent / outdent the line
  //   Shift + Alt + F          Format the whole file
  //   Ctrl + K, Ctrl + F       Format the selected code
  //   Ctrl + A                 Select all
  //   Ctrl + L                 Select the current line
  //
  // SELECTING AND MULTI-CURSOR
  //   Ctrl + D                 Select the next match of the selected word (press again for more)
  //   Ctrl + Shift + L         Select ALL matches of the selected word
  //   Alt + Click              Add another cursor
  //   Ctrl + Alt + Up / Down   Add a cursor above / below
  //   Shift + Alt + Drag       Box (column) selection
  //   Ctrl + Shift + Right/Left Select word by word
  //   Home / End               Go to the start / end of the line
  //   Ctrl + Home / End        Go to the start / end of the file
  //
  // FIND AND REPLACE
  //   Ctrl + F                 Find in the file
  //   Ctrl + H                 Replace in the file
  //   F3 / Shift + F3          Next / previous match
  //   Ctrl + Shift + H         Replace in all files
  //   Ctrl + G                 Go to a line number
  //   Ctrl + Shift + O         Go to a symbol (function, variable) in the file
  //   Ctrl + T                 Go to a symbol in the whole project
  //
  // CODE HELP (TypeScript)
  //   Ctrl + Space             Show suggestions (IntelliSense)
  //   Ctrl + Shift + Space     Show parameter hints
  //   F12                      Go to definition
  //   Alt + F12                Peek definition (small window)
  //   Shift + F12              Find all references
  //   F2                       Rename a symbol everywhere (safe rename)
  //   Ctrl + .                 Quick fix / refactor (for example add missing import)
  //   Ctrl + Click             Go to definition
  //   Alt + Left / Right       Go back / forward in the cursor history
  //   Ctrl + K, Ctrl + I       Show hover information
  //   Ctrl + Shift + M         Show the Problems panel (errors and warnings)
  //   F8 / Shift + F8          Go to the next / previous problem
  //
  // FOLDING AND VIEW
  //   Ctrl + Shift + [ / ]     Fold / unfold the code block
  //   Ctrl + K, Ctrl + 0       Fold all  | Ctrl + K, Ctrl + J  Unfold all
  //   Ctrl + + / Ctrl + -      Zoom in / out
  //
  // RUN AND DEBUG
  //   F5                       Start debugging  | Ctrl + F5 Run without debugging
  //   F9                       Add / remove a breakpoint
  //   F10 / F11                Step over / step into  | Shift + F11 Step out
  //   Shift + F5               Stop debugging
  export {};

  // ---- Easy: practise on these lines ----
  // 1) Click on this line and press Alt + Down to move it. Press Alt + Up to move it back.
  const tryMove: string = "move me with Alt + Up / Down";
  // 2) Click on the next line and press Shift + Alt + Down to copy it below.
  const tryCopy: string = "copy me with Shift + Alt + Down";
  console.log(tryMove, tryCopy);

  // ---- Medium ----
  // 3) Double-click the word `total` and press Ctrl + D twice to select the next matches. Type to rename all of them.
  const total: number = 1;
  const doubleTotal: number = total * 2;
  console.log(total, doubleTotal);
  // 4) Press Ctrl + Shift + L on the word `total` to select every `total` in the file.

  // ---- Tricky ----
  // 5) Click on `renameMe` and press F2 to rename it safely everywhere it is used.
  const renameMe: number = 10;
  console.log(renameMe + renameMe);
  // 6) Hold Ctrl and click `renameMe` to jump to its definition. Alt + Left brings you back.

 // ---- Difficult ----
 // 7) Messy code. Press Shift + Alt + F to format the whole file, and see what changes:
 const messy   =   {a:1,b:2,
   c:  3};
 console.log( messy );
 // 8) Unused variable: hover over the grey name, press Ctrl + . and choose a quick fix.
 const unusedVariable: number = 5;
 void unusedVariable;
 // 9) Press Ctrl + Shift + M to open the Problems panel and see errors from the whole project.

