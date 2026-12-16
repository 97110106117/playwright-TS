export {};
/**
 syntax 
      let var_name: type = value;
 */

console.log("--------- Basic data types -------------");
let name: string = "Anjali";
let age: number = 30;
let isWorking: boolean = true;

console.log(`Name: ${name}`);
console.log(`age: ${age}`);
console.log(`I am working woman:  ${isWorking}`);

console.log("--------- Special data types -------------");
//1.any
let profile: any = "QA";
profile = "Sr QA 1";
console.log(profile);

//2.unknown
//unknown is safer than any
//unknown is same as any, but u must check type before using it
let num: unknown;
num = "Anjali";
if (typeof num === "string") {
  console.log(`num is string:  ${num}`);
}

if (typeof num === "number") {
  console.log(`num is number: ${num}`);
}

//3.void
//void means function doesnt return anything
function getName(): void {
  console.log("Inside function get name");
}
getName(); //Inside function get name

/*
Not allowed
-------------------
function getNameString(): void {
  return "Anjali Singam";
}
console.log(getNameString());
*/
