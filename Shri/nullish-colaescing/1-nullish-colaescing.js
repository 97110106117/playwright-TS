/*
Nullish colaescing:
- use null , undefined
- If value is null or undefined, then I want some default value to be printed
- Otherwise use the value
- ??
*/

let data; //undefined
console.log(data ?? "Guest"); //Guest
let data2 = null;
console.log(data2 ?? "Guest"); //Guest

let data1 = "Anjali";
console.log(data1 ?? "Guest"); // Anjali

console.log("-------diff bet || n ?? -------");
console.log("" || "Guest"); //Guest
console.log("" ?? "Guest"); //empty
console.log(0 ?? "Guest"); //0
console.log(null ?? "Guest"); //Guest

console.log("-------multiple times using ?? -------");

let name = null;
console.log(name ?? "Guest" ?? "Welcome"); //Guest
