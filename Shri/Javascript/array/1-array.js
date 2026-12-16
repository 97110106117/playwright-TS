/*Array
 - Array is a special type of object used to
   store multiple values in a single variable
*/
const arr = [10, 20, 30];
console.log(`print typeof array value:- ${typeof arr}`); //object
console.log(arr[0]); //10
console.log(arr.length); // in arr lengthis property not method

console.log("-------------- Array Method ----------------");
console.log("-------------- Push (Add value at end) ----------------");
/* push:-
- push mutates original value 
- push()
*/

//arr = [ 10, 20, 30 ]
arr.push(40);

//arr = [ 10, 20, 30, 40 ]
arr.push("anjali", "59");

console.log(`Add values at end:- ${arr}`); //[ 10, 20, 30, 40, 'anjali', '59' ]

console.log("--------------- Pop (remove value at end)---------------");
//[ 10, 20, 30, 40, 'anjali', '59' ]
arr.pop();
console.log(`remove last 1 value:- ${arr}`); //[ 10, 20, 30, 40, 'anjali' ]

console.log("--------------- Unshift (Add value at first)---------------");
//[ 10, 20, 30, 40, 'anjali' ]
arr.unshift("shri");
console.log(`add value at 1st index:- ${arr}`); //[ 'shri', 10, 20, 30, 40, 'anjali' ]

console.log("--------------- shift (remove from first)---------------");
//[ 'shri', 10, 20, 30, 40, 'anjali' ]
arr.shift();
console.log(`remove 1st value from array:- ${arr}`); //[10, 20, 30, 40, 'anjali' ]

console.log("---------- concat (combining values)-------------");
const arr1 = [10, 20];
const arr2 = [30, 40];

//arr1.concat(arr2); //not muted(not change value)
//console.log(arr1); //[10,20]

const arr3 = arr1.concat(arr2);
console.log(`concat arr1 & arr2 arrays value:- ${arr3}`); //[ 10, 20, 30, 40 ]

const arr4 = arr1.concat(arr2, arr3);
console.log(`concat arr2 & arr3 arrays value:-${arr4}`); //[ 10, 20, 30, 40, 10, 20, 30, 40]

console.log("---------- Slice -------------");
/*
slice:-
 - slice(index, slice count no)
 - slice count no. = it will slice till given count no. from 5 want 3 then use slice
 - return piece of array
 - it doesnot mutate the original array
  */

const ar = [30, 44, 88, 299, 20];
console.log(`slice 2 value & print 3 values:- ${ar.slice(0, 3)}`); //[ 30, 44, 88 ] slice(0,3)0 - index, 3 - no. means we want only 3 no.s entered 3

//[ 30, 44, 88 ]
console.log(`slice 1 & print 2 values:- ${ar.slice(0, 2)}`); //[ 44, 88 ] 2-1 = 1 got 2 no.s want 3 increase no.

console.log("---------- Splice -------------");
/*
splice:-
 - splice(startIndex, remove count no, replace no)
 - remove count no = opposite of slice want to remove 3 from 5 and replace it use splice
 - remove, add or replace something in between
 - It mutes the original array
 */

/*------Add single value in array -----*/
const ar1 = [10, 20, 230, 40, 50];

//startindex, remove, replace
ar1.splice(0, 3, 30);
console.log(`add single value:- ${ar1}`); // [ 30, 40, 50 ] -- replaced 3 values 10,20,230 with 30

//[ 30, 40, 50 ]
ar1.splice(1, 2, 15);
console.log(`add single value:- ${ar1}`); // [ 30, 15 ]

/*------Add multiple value in array -----*/
// [ 30, 15 ]
ar1.splice(0, 1, 16, 17, 19, 20);
console.log(`add multi value:- ${ar1}`); //[ 16, 17, 19, 20, 15 ]

/*------Without removing adding value in array -----*/
//ar1=[ 16, 17, 19, 20, 15 ]
ar1.splice(1, 0, 18);
console.log(`without removing add value:- ${ar1}`); //[ 16, 18, 17, 19, 20, 15 ]

/*------delete single value in array -----*/
//[ 16, 18, 17, 19, 20, 15 ]
ar1.splice(0, 1);
console.log(`delete single value:- ${ar1}`); //[ 18, 17, 19, 20, 15 ]

/*------delete multi element in array -----*/
//[ 18, 17, 19, 20, 15 ]
ar1.splice(0, 2);
console.log(`delete multi value:- ${ar1}`); //[ 19, 20, 15 ]

/*------delete all value starting from any index-----*/
//[ 19, 20, 15 ]
ar1.splice(2);
console.log(`delete all value starting from 2nd index:- ${ar1}`); //[ 19, 20 ]

//[ 19, 20 ]
ar1.splice(1);
console.log(`delete all value starting from 1st index:- ${ar1}`); //[ 19 ]

console.log("---------- Join -------------");
/* Join:-
 - converting array into string (return type string)
 */
const data = [10, 20, 30];
const data1 = data.join(";");
console.log(`join values with given symbol:- ${data1}`); //10;20;30
console.log(typeof data1); //string

console.log("---------- Reverse -------------");
const data2 = [100, 200, 300];
const d = data2.reverse();
console.log(`reverse array value:- ${d}`); //;[ 300, 200, 100 ]

console.log("---------- Include -------------");
/* include:-
 - return type boolean
 - It check at element is present or not
*/
const data3 = [30, 40, 5];
const d3 = data3.includes(5);
console.log("Array includes 5 value is true or false :- " + d3); //true

/*---------------------------------------- */
console.log("--Array methods all in one frame--");

const str = [10, 20, 30, 40, 50];
str.push(90);
console.log("push - " + str);

str.pop();
console.log("pop - " + str);

str.unshift("Anjali");
console.log("unshift - " + str);

str.shift();
console.log("shift - " + str);

console.log("slice - " + str.slice(0, 4));
console.log("splice - " + str.splice(0, 2, 55, 66));
