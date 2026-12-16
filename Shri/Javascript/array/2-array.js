console.log("------------ Spread operator --------------");
/* Spread:-
 - use 3 dots(...) to spread array values
 - Spreading elements in array format
 - or combining array in array format
*/
const a1 = [10, 20];
const a2 = [30, 40];
const combineArr = [...a1, ...a2];
console.log("spreading values in array format:- " + combineArr); //[ 10, 20, 30, 40 ]

console.log("------------ Destructuring operator --------------");
/* Destructuring:-
 - values are assigned to variables according to 
 their positions in the array.
*/
const arr = [10, 20, 30];
/*----without destructuring----- */
console.log(arr[0]); //10
console.log(arr[1]); //20
console.log(arr[2]); //30

/*----with destructuring----- */
const [firstValue, secondValue] = arr;
console.log("destructure 1st value:- " + firstValue); // 10
console.log("destructure 2nd value:- " + secondValue); // 20

/*---- destructuring using skipping array value----- */
const [firstValue1, , thirdValue] = arr;
console.log("destructure 1st value:- " + firstValue1); // 10
console.log("destructure 2nd value:- " + thirdValue); // 20

/*---- destructuring using Index and text array value----- */
const fruits = ["Apple", "Banana", "Kiwi"];
const { [0]: fruit1, [1]: fruit2 } = fruits;
console.log(fruit1); //Apple

/*---- destructuring using rest array values ----- */
/* rest:-
 - use 3 dots(...) to cut unwanted values in new array
 - in place of rest anything can be used i.e best,abc,etc
 - can destructure rest values/can remove 
 */
const num = [10, 20, 3, 4, 5, 6];
const [a, b, ...rest] = num;
console.log(a); //10
console.log(b); //20
console.log(rest); //[ 3, 4, 5, 6 ]
console.log(typeof rest); //object

console.log("-------- destructuring using swapping no.s --------");
let num1 = 10;
let num2 = 20;
let c = [num1, num2];
console.log(c); //[ 10, 20 ]

const [bb, aa] = c;

console.log("B:- " + bb);
console.log("A:- " + aa);

console.log("----Returning array from function and destructuring ----");
function getData() {
  const arr = [10, 20, 30];
  return arr;
}
//console.log(getData()); //[ 10, 20, 30 ]
const [firstValue2,,thirdValue2] = getData();
console.log(firstValue2); //10
console.log(thirdValue2); // 30

