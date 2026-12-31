//Synchronous
//code run line by line

console.log("First statement");
console.log("Second statement");
console.log("Third statement");

console.log("-----async------");
console.log("First");

setTimeout(() => {
  console.log("Second");
}, 3000);

console.log("Third");
/*
-----async------
First
Third
Second
 */

/*
- If funciton is returning promise, we need to handle it using await keyword
- If you r using await in function,then function should be declare as async
- await can declare inside async function only
*/
async function getDetails() {
  await this.name;
}
