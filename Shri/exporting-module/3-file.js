/*
Note:- ./filepath - single dot is used for same folder, 
       ../array/1-array - double dots used for navigating diff folder

Module exporting means :-
- Sending the code from one file
- Receiving the code from another file

2 Ways of sending and receiving code
 - 1. CommonJS (Old way)
 - 2. ES Module (ES6 2015 modern way)

 1. CommonJS way:-
 - need to use module.exports
 - need to use require("file-path"), no need of file extension i.e .js
 
 2. ES module way:-
 - export - using to export var and func from other file
 - import 
 - you should provide extension (.js) for files


*/
let age = 30;

/*----------Arrow function---------- */
const getAge = () => {
  console.log("Inside age arrow function");
};
module.exports = { age, getAge };
