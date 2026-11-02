/*---2 ways of receiving code / importing----*/

/*--- 1st way----*/
const obj = require("./3.file");

// by using single variable 'obj' can
// call var and functions from other file
console.log(obj.age); //30
obj.getAge(); //Inside age arrow function

/*--- 2st way object destructure----*/
const { age, getAge } = require("./3.file");
console.log(age);  
getAge();   

