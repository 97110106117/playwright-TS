//What is string
//String in JS is squence of charaters which is used to represent text

let name = "Anjali";
let city = "Pune";
let color = `blue`;                                //template literal ` backticks
let nuts = "brazilnuts";
let sim = 'Airtal';

//2 Ways to create String
let a = "Shri"      // String literal
console.log(typeof a);               // string

let b = new String("Anjali");
console.log(typeof b);            // object

//String is immutable

// (we can't change value) of original variable
//i.e we cant change initial value but instead it will create the new string in memory, why this? 
//bcz this string concept vadilty used  in any projects , so to make memory efficient are made this immutable

let str = "Anju";  // initial value  - immutable, so create new string in memory

//if store this concatination in a variable  =>  then 'str' reference will change from "Anju" => "AnjuShri"
str = str.concat("Shri"); 
console.log(str);

console.log("--------------- String Template Literals ----------------");
let ageAju = 30;
let role ="QA";

console.log("I am Anjali, my age is" + ageAju + "is, and" + "my role is" + role);

//Template literals are declared by using ` (backtick)
console.log(`I am Anjali, my age is ${ageAju} , and my role is ${role}`);

function age(){
    return 30;
}
console.log(`My age is : ${age()}`);

console.log("line1 \n line2");
console.log(`line1
    line2`);                               ////can use backticks
















