
✅ Allowed Characters
Letters (a–z, A–Z)

Digits (0–9) but cannot start with a digit

Underscore (_)

Dollar sign ($)


❌ Not Allowed
No spaces – Use camelCase or underscores instead.

No special characters – e.g., @, #, &, %, - (hyphen), *, /, etc.

Cannot start with a digit – 1var ❌, but var1 ✅

🔤 Case Sensitivity
myVariable, MyVariable, and MYVARIABLE are three different variables.

🚫 Reserved Keywords
You cannot use JavaScript reserved words as variable names. Examples:

Category	Examples
Control	break, case, catch, continue, default, delete, do, else, finally, for, function, if, in, instanceof, new, return, switch, this, throw, try, typeof, var, void, while, with

Future reserved	class, const, enum, export, extends, import, super, await (in modules)
Strict mode	implements, interface, let, package, private, protected, public, static, yield
⚠️ let, const, and class are also reserved – they cannot be variable names.

📝 Naming Conventions (Best Practices – not strict rules)
camelCase – firstName, totalPrice (most common for variables)

PascalCase – reserved for class/constructor names

UPPER_SNAKE_CASE – for constants (e.g., MAX_SIZE = 100)

Meaningful names – avoid single letters except for loop counters (e.g., i, j)

✅ Valid Examples
javascript
let myVariable;
let _privateVar;
let $dollarVar;
let num1;
let camelCaseExample;
let _underscoreStart;
let $startWithDollar;

❌ Invalid Examples
javascript
let 1stVariable;      // starts with digit
let my-variable;      // hyphen not allowed
let my variable;      // space not allowed
let class;            // reserved keyword
let for;              // reserved keyword
let @name;            // special character

💡 Pro tip: Always declare variables with let, const, or var – otherwise they become global properties (bad practice). Modern JavaScript prefers const (for values that don’t change) and let (for values that do). Avoid var in new code.

// ✅ VALID
let _privateValue;
let $dollar;
let camelCaseRule;
let variable99;
let _99problems;

// ❌ INVALID
// let 99problems;      // starts with digit
// let my value;        // space
// let my-value;        // hyphen
// let class;           // reserved keyword
// let @home;           // special char


📝 Naming Conventions (Best practices – not strict rules)

Convention	                    Example	                                When to use

camelCase	                    let firstName = "John";	            Variables, function names 

PascalCase	                    class PersonAccount {}	            Class names, constructors

UPPER_SNAKE_CASE                const MAX_WIDTH = 1024;	            Constants (values that never change)

Single letter (loop counters)	for (let i = 0; i < 10; i++)	    Acceptable only for small scopes


🚫 Reserved Keywords (cannot use)

Keyword	Example (invalid)
class	let class = "Math"; ❌
for	let for = 5;            ❌
if	let if = true;          ❌
return	let return = "ok";  ❌
let	let let = 10;           ❌ (confusing, but actually valid in some contexts? Better to avoid) Actually let let is syntax error.
const	let const = "fixed"; ❌
function	let function = () => {}; ❌