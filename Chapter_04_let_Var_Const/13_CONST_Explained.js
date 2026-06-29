const BASE_URL = "https://google.com"
BASE_URL = "https://techsimplified.com"

/* Output is error because you are trying to reassign new value to a CONSTANT variable. 

[Running] node "c:\Users\deept\Desktop\Automation_Projects\Playwright_Git\Chapter_04_let_Var_Const\13_CONST_Explained.js"
c:\Users\deept\Desktop\Automation_Projects\Playwright_Git\Chapter_04_let_Var_Const\13_CONST_Explained.js:2
BASE_URL = "https://techsimplified.com"
         ^

TypeError: Assignment to constant variable.
    at Object.<anonymous> (c:\Users\deept\Desktop\Automation_Projects\Playwright_Git\Chapter_04_let_Var_Const\13_CONST_Explained.js:2:10)
    at Module._compile (node:internal/modules/cjs/loader:1830:14)
    at Object..js (node:internal/modules/cjs/loader:1961:10)
    at Module.load (node:internal/modules/cjs/loader:1553:32)
    at Module._load (node:internal/modules/cjs/loader:1355:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47

Node.js v24.15.0

[Done] exited with code=1 in 0.126 seconds 

What [Done] means
[Done] just means: "The program has finished running."

What exited with code=1 means
Every program, when it finishes, sends a small exit code back to the computer. Think of it like a thumbs up or thumbs down:

Code 0 = 👍 Success – Everything worked perfectly.

Code 1 (or any other number) = 👎 Error/Failure – Something went wrong.

What in 0.126 seconds means
That's simply how long your program ran before crashing – 0.126 seconds (a tiny fraction of a second). The computer is super fast!

"Your program finished (because it crashed). It took 0.126 seconds. It did not finish successfully – there was an error (code 1)."


What went wrong

Earlier in the code (probably on line 1), BASE_URL was declared as a const (short for constant). A constant is like a locked box – you can put a value inside it once, but after that you cannot change it.

So when the code reached line 2 and tried to change that value, JavaScript said:

"No way! This is a constant variable. You cannot assign a new value to it."

That's exactly what the error says:

text
TypeError: Assignment to constant variable.
Assignment = trying to put a new value into something.

Constant variable = a box that is not allowed to change.

What you should do instead
To fix this, you have two choices:

If you never want to change BASE_URL – keep it as const and remove the second line (don't try to change it). Use it only once when you create it.

Example:

js
const BASE_URL = "https://techsimplified.com";
// That's it – no reassigning later
If you do need to change it later – use let instead of const:

js
let BASE_URL = "https://first-url.com";
BASE_URL = "https://techsimplified.com";  // This is allowed with 'let'


*/