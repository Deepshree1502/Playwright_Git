/*This is the example of Hot Code : Hot code is when you run any code multiple times means we are executing 
it multiple TimeRanges,anything which is repeatative in nature or not simple is Hot CommandEvent*/

let a = 10; // it is a Simple code not a hot code

 /*But If we include something like this which needs optimization of simplification is called Hot Code*/
 
 function add(a,b){
    return(a+b);
 }
 let result;
 for(let i=0; i<50; i++)
 {
    result = add(i,i+1);
 }
     console.log("Result is", result);
