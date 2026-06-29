function printHello() {
    console.log("Hello from function body");
    var a = 20;
    console.log(a);
    if (true) {
        var a = 30;
        console.log(a);
    }
    console.log("F ->", a)
}
printHello();

/* Output
[Running] node "c:\Users\deept\Desktop\Automation_Projects\Playwright_Git\Chapter_04_let_Var_Const\16_var_functionscope.js"
Hello from function body
20
30
F -> 30

[Done] exited with code=0 in 0.14 seconds */