// let x= 10;
// console.log(x);


for(let i= 0;i<2;i++)
{
    console.log(i, print());
}

function print(){
    console.log("Hello");
}
//Interesting thing to observe here is that print is not returning any thing so we are getting undefined in output 
//This proble is fixed in below program where we are returning value with print
// Output > 
// Hello
// 0 undefined
// Hello
// 1 undefined

// Here is the fixed code by returning the value.
// for(let a= 0;a<2;a++)
// {
//     console.log(a, print());
// }

// function print(){
//     return "I am in print function";
// }
// //Output >
// //  0 I am in print function
// //  1 I am in print function

//What happens when we write a code
//let x= 10;


/*
Let is to create
x is variable name (like a container)
10 is the value in that container

I)

II) Step By STep Breakdown of Code

    COde > V8Engin(this will convert the code in step by step format) > 1. Lexical Analysis 2. AST...
1) Lexical Analysis(Tokenization)
    The engine(v8) first braeks the raw code into small meaningful chunks called Tokens.

    example = > let x= 10;
Token -> [let] [x] [=] [10] [;]

2) Parsing(Sysntax Analysis)
        Token    Type
        let     Keyword
        a       identifier
        =       operator    
        10      Literal  
        ;       punctuation
        console identifier
        .       operator
        log     identifier
        (       punctuation
        a       identifier
        )       Literal 


  3) Create AST

    Here this tokens are then organised again in a tree like Structure called an Abstract Systax Tree(AST).AST. This represents the gramatical structure of CommandEvent.apply
    If any syntax is there then it will be caught here.Here every token is divided into its type.
    Program 
    |
    VAriable Declaration
    /\
    Identifier  Literal
    (x)         (10)


4)Interpreator Ignition or Convert AST to Byte code
5) Execution 

Step 1  Allocate memory for a 
Step 2  Store value 10 in memory
Step 3  Evaluate console.log(a)
Step 4  Fetch Value 10 from memory
Step 5  Send value to console output
Step 6  Print 10 in terminal/browser 

So this code will take 5 steps to execute because no optimazation is required
let x= 10;
console.log(x);

Step 6 
Profiler > Used for repeated code
Step 7 > Compiler> Turbofan > convert code to machine code
Step 8 > Optimization Code > 
Step 9 > CPU







    */
