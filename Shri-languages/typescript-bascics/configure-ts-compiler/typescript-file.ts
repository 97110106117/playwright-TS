let age = 100;
console.log();

/*
 * Command to install ts-node
 - npm install --g ts-node
 - Then we need to create tsconfig.json by using command:
 - tsc --init
 - then inside tsconfig,json , we need to set
      "module": "commonjs",  
     "target": "es6",     
 - command to execute ts file
 - ts-node<filepath> e.g ts-node file.ts
 */

//ts-node
//npm: node package manager

/*
* Normal Typescript Execution (without ts-node)
 file1.ts
 |
 tsc compiler (file1.ts)
 |
 file1.js
 |
 node file1.js
 */

/*
  * Execution With ts-node
   file1.ts
   |
   ts-node
   |
   compile + execution
  */

//command: ts-node file1.ts
// js file will not create now
