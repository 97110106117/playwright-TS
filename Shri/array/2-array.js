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

/*---- destructuring skipping array value----- */
const [firstValue1, , thirdValue] = arr;
console.log("destructure 1st value:- " + firstValue1); // 10
console.log("destructure 2nd value:- " + thirdValue); // 20

/*---- destructuring Index and text array value----- */
const fruits = ["Apple", "Banana", "Kiwi"];
const { [0]: fruit1, [1]: fruit2 } = fruits;
console.log(fruit1); //Apple

/*---- destructuring rest array values ----- */
const num = [10, 20, 3, 4, 5, 6];
const [a, b, ...rest] = num;
console.log(a); //10
console.log(b); //20
console.log(rest); //[ 3, 4, 5, 6 ]
console.log(typeof rest); //object
