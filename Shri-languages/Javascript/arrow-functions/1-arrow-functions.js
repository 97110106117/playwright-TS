function add(num1, num2) {
  return num1 + num2;
}

const addition = add(10, 20);
console.log(addition);

console.log("------------- Arror Function -------------");
//Arror function is a shortest way to write function in JS

const adds = (num1, num2) => {
  return num1 + num2;
};
const additions = add(10, 20);
console.log(additions);

console.log("-----Remove return and brackets------ ");

const add1 = (num1, num2) => num1 + num2;
const addition1 = add1(20, 30); // calling function
console.log(addition1);

console.log(typeof add1); //function
console.log(typeof add1()); //number

console.log("-----One Parameter, Remove brackets------ ");
const add4 = (num1) => num1 * num1;
console.log(add4(2));

console.log("-----No  Parameter, use brackets------ ");
const greets = () => console.log("No para");
greets();

