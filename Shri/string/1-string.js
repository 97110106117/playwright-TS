//What is string
//String in JS is sequence of charaters which is used to represent text

let name = "Anjali";
let city = "Pune";
let color = `blue`;      //backtick `                         //template literal ` backticks
let nuts = "brazilnuts";
let sim = 'Airtal';

//2 Ways to create String
let a = "Shri"      // String literal
let b = new String("Anjali");

//String is immutable

// (we can't change value) of original variable
//i.e we cant change initial value but instead it will create the new string in memory, why this? 
//bcz this string concept designed/validity used  in any projects , so to make memory efficient are made this immutable

let str = "Anju";  // initial value  - immutable, so create new string in memory
str = str.concat("Shri"); //store concatination in a variable,  change ref to anju -> anjushri
console.log(str);

console.log("--------------- String Template Literals ----------------");
let ageAnju = 30;
let role ="QA";

console.log("I am Anjali, my age is" + ageAnju + "is, and" + "my role is" + role);

//Template literals are declared by using ` (backtick)
console.log(`I am Anjali, my age is ${ageAnju} , and my role is ${role}`);

function age(){
    return 30;
}
console.log(`My age is : ${age()}`);

console.log("line1 \n line2");
console.log(`line1
    line2`);                               ////can use backticks
















