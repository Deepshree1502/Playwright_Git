/*
var v = 10;
let l = 20;
const c = 3.14;

var browser = "Chrome";
var browser = "Firefox"; // redeclaration allowed
browser = "Edge"; // reassignment allowed 
 
*/

var testcase = ["login", "logout", "signup"];
for (var i = 0; i < testcase.length; i++) {
    console.log("Now Running test", testcase[i])
}
console.log("I is available out side ", i) // this is the loop hole of var that it is available outside as well. We can say that if my maid is working at my home she should not be available for others at same time.

//Var is function scoped explained here:- 
var a = 10;
console.log("I am global ", a);

function printHello() {
    var a = 20; //Local Scope
    console.log("I am inside function", a);
    if (true) {
        var a = 30;
        console.log("I am in If loop now", a)
    }
}
printHello();