//Map is used to transform every element of array

const a1 = [10, 20, 30];
const newArr = [];

for (let i = 0; i < a1.length; i++) {
  newArr.push(a1[i] + 10);
}

console.log(newArr); //[ 20, 30, 40 ]

console.log("----------- Map ------------");
//Map is used to transform every element of array
const a2 = [10, 20, 30];

function add(num) {
  return num + 10;
}

// map(add) -> callbackfunction is used so we didnt send like this map(add())
const arr = a2.map(add);
console.log(arr); //[ 20, 30, 40 ]

console.log("-------------Pass function----------------");
const a3 = [10, 20, 30];
const arr1 = a3.map(function add(num) {
  return num + 10;
});

console.log(arr1); //[ 20, 30, 40 ]

console.log("--------------pass arrow function---------------");
const a4 = [10, 20, 30];
const arr2 = a4.map((num) => {
  return num + 10;
});

console.log(arr2); //[ 20, 30, 40 ]
console.log("--------------pass arrow function using param---------------");
const a5 = [10, 20, 30];
const arr3 = a5.map((num) => num + 10);

console.log(arr3); //[ 20, 30, 40 ]
