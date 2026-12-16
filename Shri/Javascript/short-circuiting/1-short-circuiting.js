/*
short ciruiting:
- use && , ||
*/

/*
Rule:
- If 1st value is false, it stops there itself
- if 1st value is true, then it check next value
*/

console.log("--------- && --------");
console.log(true && true); //true
console.log(true && false); //false
console.log(false && true); //false

console.log(false && "Hello"); //false
console.log(true && "Hello"); //Hello

console.log(1 && 2); // 2
console.log(true && 2); //2

console.log("--------- with 3 values --------");
/*
Rule:
- If 1st falsy value , it stops there itself
- OR the last value is everything is truthy

falsy value : 0, false, undefined, NaN, null,""
*/
console.log(1 && 2 && 3); //3
console.log(1 && false && 3); //false
console.log(1 && 0 && 3); //0
console.log(1 && undefined && 3); //undefined
console.log(undefined && 1 && 3); //undefined
console.log(null && 1 && 3); //null
console.log(1 && "" && 3); //""
