console.log("-------8.Passing Param type to an arrow funciton-----");

const add = (num1: number, num2: number): number => {
  return num1 + num2;
};
let a: number = add(10, 20);
console.log(a);

//above code in 1 line
const add1 = (n1: number, n2: number): number => n1 + n2;
console.log(add1(10, 40));

const getNumber = (num: number) => num * num;
console.log(getNumber(2));

console.log("-------9.funciton with array as param-----");
function printNumbers(numbers: number[]) {
  for (const num of numbers) {
    console.log(num);
  }
}
const arr = [10, 20, 30];
printNumbers(arr);
printNumbers([22, 33, 44]);

console.log("-------10.Using for each-----");
function printNumbers1(numbers: number[]) {
  /*
    java
    for(const element of object){

    }
  */

  //function inside function ----> call back function
  numbers.forEach((num) => {
    console.log(num);
  });
}
printNumbers1([24, 34, 44]);

//other way of writting foreach
function printNumbers2(numbers: number[]) {
  const add = (num: any) => {
    console.log(num);
  };

  numbers.forEach(add);
}
console.log(printNumbers2([100, 200, 300]));

setTimeout(() => {
  console.log("this is the first message");
}, 5000);
