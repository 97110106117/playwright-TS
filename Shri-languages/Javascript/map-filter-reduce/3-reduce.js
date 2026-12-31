//reduce
const a1 = [10, 20, 30];
let sum = 0;
for (let i = 0; i < a1.length; i++) {
  sum = sum + a1[i];
}
console.log(sum); //60

console.log("-------------------");
//acc - accumulator
//curr - current value
// initial - 0
const a2 = [10, 20, 30];
const sumOfArray = a2.reduce((acc, cur) => {
  return acc + cur;
}, 0);

console.log(sumOfArray); //60

/*
acc  cur   result(acc)
0    10       10
10   20       30
30   30       60
*/

const a3 = [1, 2, 3];
const sumOfMultiArray = a3.reduce((acc, curr) => {
  return acc * curr;
}, 2);

console.log(sumOfMultiArray);
/*
acc  cur   result(acc)
2    1       2
2    2       4
4    3       12
*/

const fruits = ["apple", "banana", "orange", "apple", "banana", "apple"];
/*
o/p
{"apple": 3,
 "banana": 2,
 "orange": 1
}
*/

const noOfFruits = fruits.reduce((acc, curr) => {
  acc[curr] = (acc[curr] || 0) + 1;
  return acc;
}, {});
console.log(noOfFruits);

/*
acc                                curr    acc[curr]||0           acc[result]
{}                                 apple   undefined || 0  0+1=1  {"apple":1}
{"apple":1}                        banana  undefined || 0  0+1=1  {"apple":1,"banana":1}
{"apple":1,"banana":1}             orange  undefined || 0  0+1=1  {"apple":1,"banana":1,"orange":1}
{"apple":1,"banana":1,"orange":1}  apple   1||0            1+1=2  {"apple":2,"banana":1,"orange":1}
{"apple":2,"banana":1,"orange":1}  banana  1||0            1+1=2  {"apple":2,"banana":2,"orange":1}
{"apple":2,"banana":1,"orange":1}  apple   2||0            2+1=3  {"apple":3,"banana":1,"orange":1}
*/
