/*
Optional Parameters:
- A params, if not required while calling a funciton
- If i don't pass any param, still my function will work with default value
*/
function greets(name) {
  console.log("Welcome" + name);
}

//greets("Anjali");
greets(); // Welcome Undefined

console.log("----------------- Adding optional value -----------------");
// providing default/optional value i.e 'Guest' and guest replace undefined value
function greets(name = "Guest") {
  console.log("Welcome" + name);
}

// Welcome Undefined
greets(); // Welcome Guest      
greets("Anju"); //Welcome Anju

