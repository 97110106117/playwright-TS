/*
Imports:-
 - imports the exported object from 1-file.js.
 - used require("file path") no need of file extension of .js 
 - { name } -> extracts the name property from that object. 
 - This is called object destructuring.
*/

//const name = require("./1-file");
//console.log(name); //{ name: 'Umanjali', getName: [Function: getName] }

const nm = require("./1-file");
console.log(nm.name); //Umanjali

const getObj = require("./1-file");
getObj.getName(); //Inside getName function

/*------------ Using Destructuring object ---------*/
const { name, getName } = require("./1-file");
console.log(name); //Umanjali
getName(); //Inside getName function

