export {};
console.log("Hello,Anjali");

let age = 25;
console.log(`Age: ${age}`);

/*
ts code not run diretly, so follow this step for 1st time execution
1. if want to run .ts file
2. open terminal and paste 'copy related path' of this file
3. enter 'tsc' then paste related path
4. Again enter 'node' then paste related path and change .ts to .js if needed
5. Noq .js file get created and execute code 
6. tsc--> typescript compiler,  npm  --> node package manager, g --> globally

To run code directly, install 'ts-node' package
steps
1. enter 'npm install --g ts-node' and run
2. enter 'tsc --init' then it create config file
3. Now change this 2 in config file 
     "module": "nodenext",   --> "commonjs"
    "target": "esnext",      --> "es6"   --> version

4. now reload page --> ctrl shift p then mouse redirect to top search bar 
    --> now enter reload window and select from dropdown
5. now run and enter 'ts-node' in terminal will get output
*/
