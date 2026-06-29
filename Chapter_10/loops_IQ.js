// for loop variants: There are three varients of for loop
// For for of ; forin ; forEach
// Sysntax: for (ICU) > (Initialization, condition, update)
// {
//     //Block of code
// }

for (let i = 0; i < 10; i++) {
    console.log("Loop counter is " + i);
    //Here the numbers will print till 0 to 9 and loop will run 10 times
}


for (let i = 0; i > 1; i++) {
    console.log("It will never come in Loop,because 0 > 1 condition is always false");

}

for (let i = 0; ; i++) // This is correct but see the console log
{
    console.log
        ("It is an infinite Loop,because there is no condition,it is like I asked to start the race but did not give instruction to stop");

}

