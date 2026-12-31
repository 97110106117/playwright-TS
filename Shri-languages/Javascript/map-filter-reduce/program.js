console.log("count num");

const arr = [1, 2, 4, 4, 4, 5, 6, 5, 5, 4, 4, 6];
const obj = {};

const obj1 = { name: 1 };
console.log(obj1["name"]);  //1

for (let i = 0; i < arr.length; i++) {
  const num = arr[i];
  if (obj[num]) {
    obj[num] = obj[num] + 1; //{ '4': 5, '5': 3, '6': 2 }
    //obj[num]++;
  } else {
    obj[num] = 1; //{ '1': 1, '2': 1, '4': 1, '5': 1, '6': 1 }
  }
}
console.log(obj);
//{ '1': 1, '2': 1, '4': 5, '5': 3, '6': 2 }


console.log("--------------------------------------------------------");
console.log("Even num filter");

const arr1 = [10, 29, 38, 44, 72, 2, 4];
const evenNum = arr1.filter((num) => {
  if (num % 2 === 0) return num;
});
console.log(evenNum);

console.log("--------------------------------------------------------");
console.log("filter on object");

let student = [
  { name: "A", mark: 80 },
  { name: "B", mark: 45 },
  { name: "C", mark: 75 },
];

const str = student.filter((student) => {
  return student.mark > 60;
});
console.log(str); //[ { name: 'A', mark: 80 }, { name: 'C', mark: 75 } ]

const strCount = student.filter((student) => student.mark >= 50).length;
console.log(strCount); //2
