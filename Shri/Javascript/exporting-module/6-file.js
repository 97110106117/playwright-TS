//ES module way
/*--------------- way 1 ------------------------ */
import { firstName, age, getName } from "./5-file.js";
import getAge from "./5-file.js"; //default method
console.log(firstName);
console.log(age);
getName();
getAge();

// note:- if it's default method -> no need to use curly braclets while importing

/*
 After running code get warning msg to fix it
 - 1. by converting .js filepath to .mjs
 - 2. by creating package.json file
      - using command - (npm init -y)
      - -y means yes to all questions asked in terminal
 - now it will create package.json file
 - now use ctrl+shift+p to reload
 - enter "reload window" and select option from dropdown  on top center text 
 - now page get reload then run code to get ans
*/

/*--------------- way 2 ------------------------ */
/*
import { firstName } from "./5-file.js";
import { age } from "./5-file.js";
import { getName } from "./5-file.js";

*/
