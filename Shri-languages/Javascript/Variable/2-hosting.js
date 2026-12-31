//hosting in JS is a behaviour of moving variable and function declaration
// to the top of their scope before code run/execution

console.log(a1); //undefined
var a1 = 100;

var a;
console.log(a); // undefined
a = 200;
console.log(a); // 200

// console.log(age); //Cannot access 'age' before initialization
// let age = 20;

// console.log(name);  ////Cannot access 'age' before initialization
// const name = "anjali";

//---------------- 1. Function Declaration Hoisting ------------
name(); // Inside name function

function name() {
  // function declaration
  console.log("Inside name function");
}
// funciton declaration are fully hoisted

//---------------- 2. Function Expression Hoisting ------------

num(); //TypeError: num is not a function
var num = function () {
  console.log("Inside var variable function");
};

f1(); //ReferenceError: Cannot access 'f1' before initialization
let f1 = function () {
  console.log("Inside let variable function expression");
};

f2(); //ReferenceError: Cannot access 'f2' before initialization
const f2 = function () {
  console.log("Inside const variable function expression");
};

//---------------- 3. Arrow Function Hoisting ------------------

nm(); //TypeError: nm is not a function
var nm = () => {
  console.log("Inside Arrow Function");
};

nm1(); //ReferenceError: Cannot access 'nm1' before initialization
let nm1 = () => {
  console.log("Inside let variable Arrow function");
};

nm2(); //ReferenceError: Cannot access 'nm2' before initialization
const nm2 = () => {
  console.log("Inside const variaible arrow function");
};
