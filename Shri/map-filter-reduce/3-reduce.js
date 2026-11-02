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
const a2 = [10,20,30];
a2.reduce(() => {})
