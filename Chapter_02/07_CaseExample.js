/*Here are real-world variable name examples for each naming style used in JavaScript (and other languages):

1. lowercase – All letters lowercase, words separated by? Usually single word.
Usage: Single-word variables, sometimes loop counters. Not common for multi‑word because no word separation. */

let username = "john_doe";
let password = "secret123";
let index = 0;
let counter = 10;
let result = "success";


/*2. camelCase – First word lowercase, subsequent words capitalised (most common in JS).Standard for Variables and Functions
Usage: Local variables, function parameters, function names, object properties. */

let firstName = "Alice";
let totalPrice = 99.95;
let isLoggedIn = true;
let calculateTotalAmount = (price, tax) => price + tax;
let getUserData = () => { /* fetch user */ };
let lastLoginTimestamp = 1678901234567;

/*3. UPPERCASE (or CONSTANT_CASE) – All uppercase, often with underscores.
Usage: Constants that never change (configuration, magic numbers, environment variables). In JavaScript, const doesn’t force this style, but it’s a strong convention.*/

const MAX_RETRIES = 5;
const API_BASE_URL = "https://api.example.com";
const DEFAULT_TIMEOUT_MS = 3000;
const ERROR_MESSAGE_NOT_FOUND = "Resource not found";


/*⚠️ Plain UPPERCASE without underscore is possible but rare: const VERSION = "1.0.0" 

4. PascalCase – Every word starts with uppercase, no underscores.
Usage: Class names, constructor functions, React component names, TypeScript interfaces/types, namespaces. */

class UserAccount { }           // class name
function DataProcessor() { }    // constructor function (old style)
let MyComponent = () => { };    // React component name (when function is used as component)
const AppSettings = { theme: "dark" }; // can be used for singletons/namespaces


/*5. snake_case – All lowercase, words separated by underscores.

// Valid in JavaScript (though not idiomatic) 
Usage: Commonly used in Python, Ruby, SQL. In JavaScript, it’s valid but considered unconventional. You’ll sometimes see it in legacy code or projects that mix languages. */

let user_name = "Bob";
let total_price = 199.99;
let is_logged_in = false;
let calculate_total_amount = (price, tax) => price + tax;
