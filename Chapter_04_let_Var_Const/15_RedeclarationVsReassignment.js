// Example of var 

var browser = "Chrome";
console.log(browser);
var browser = "Firefox";   // redeclaration means  same variable name we are using , this is allowed in Var
console.log(browser);
browser = "Edge";          // reassignment means changing the value of variable , this is also allowed in var
console.log(browser);

// Example of let 

let name1 = "Deepti";
name1 = "New Name";        // This is called reassignment
console.log(name1);

//let name1 = "Dolly";     // This is called redeclaration which is not possible in let .You will get error as - SyntaxError: Identifier 'name1' has already been declared */

// Example of const 
const BASE_URL = "https://google.com"
//BASE_URL = "https://techsimplified.com" // This is called reassignment which is not allowed in "const" . You will get -> TypeError: Assignment to constant variable.
console.log(BASE_URL);

/* 
Output of above program
[Running] node "c:\Users\deept\Desktop\Automation_Projects\Playwright_Git\Chapter_04_let_Var_Const\15_RedeclarationVsReassignment.js"
Chrome
Firefox
Edge
New Name
https://google.com

[Done] exited with code=0 in 0.144 seconds


*/