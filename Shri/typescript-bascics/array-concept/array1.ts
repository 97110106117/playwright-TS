const numbers: number[] = [10, 20, 30];
const values: string[] = ["Anju", "Anjushri", "Umanjali"];
console.log(numbers[1]);
console.log(values[1]);

console.log("---------Mixed array (union type)---------");
let data: (string | number)[] = [10, "Anju", 20, "Shri", 30];
console.log(data);

let data1: (boolean | number)[] = [true, false, 33.3];
console.log(data1);
