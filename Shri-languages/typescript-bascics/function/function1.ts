//function is a block that perform a specific task

//1.Without param
console.log("-----------1.Without Param-----------");

function name() {
  console.log("Inside name function");
}
name();

//2.With parm
console.log("-----------2.With Param-----------");

function getName(num1: string, num2: string) {
  console.log(num1);
  console.log(num2);
}
getName("Anju", "Shri");

console.log("-----------3.Function with return type-----------");
function square(num: number): number {
  return num * num;
}
let a: number = square(2);
console.log(`square value: ${a}`);

console.log("----------- 4.Function with diff param type-----------");

function addition(p1: number, p2: string): any {
  return p1 + p2;
}
let b: string = addition(10, "Anju");
console.log("Adding 2 diff types: " + b);

console.log("----------- 5.Function without return type(void)-----------");
function getData(message: string): void {
  console.log(message);
}
getData("Function without return type");

console.log("----------- 6.Optional Parameter-----------");
function getDetails(name?: string, age?: number) {
  console.log("name: " + name);
  console.log("age: " + age);
}

getDetails("Anju", 30); //name: Anju        age: 30
getDetails("Anju"); //name: Anju         age: undefined
getDetails(undefined, 30); //name: undefined     age: 30

console.log("----------- 7.Default Parameter-----------");
//It will give us default value

function getMessageDetails(name: string, age: number = 30) {
  console.log("name: " + name);
  console.log("age: " + age);
}
getMessageDetails("Nisha"); //name: Nisha,     age: 30
getMessageDetails("Nisha", 400); //name:Nisha,    age: 400
