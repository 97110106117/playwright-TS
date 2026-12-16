//Filter is used to select/filter out elements based on some conditions

//I want to return values greater than 15
const a1 = [10, 20, 30];
const arr = a1.filter((num) => num > 15);
console.log(arr); //[ 20, 30 ]

console.log("-------using function-------");
const a2 = [10, 20, 30];
function fil(num) {
  return num > 15;
}
const arr1 = a2.filter(fil);
console.log(arr1);  //[ 20, 30 ]


