console.log("------- || --------");
/*
Rule:
- If 1st value is true,it stops there itself
- if 1st value is false,it check next false
*/

console.log(true || false); //true
console.log(false || true); //true
console.log(false || false); //false
console.log("Hello" || "Anjali"); //Hello

console.log("------- with 3 values --------");
/*
Rule:
- If 1st truthy value , it stops there itself
- OR the last value if all are falsy

falsy value : 0, false, undefined, NaN, null,""
*/

console.log(0 || null || "Anjali"); //Anjali
console.log(0 || null); //null
console.log(null || undefined); //undefined
