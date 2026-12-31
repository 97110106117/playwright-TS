// ------------ Primitive-------------
/*
Primitive Data Type - (NN,SS,BB,U)
1.Null
2.Number
3.String
4.Boolen
5.BigInt
6.Undefined
7.Symbol
*/
let num = null;    // object
let age = 32       // number
let name = "anjali"   // string
let isvalid = true   //boolean
let id = 1239n;    // bigint  - ans =>123n
let value = undefined    // undefined

console.log(age); //32
console.log(typeof num)
console.log(typeof age)
console.log(typeof name)
console.log(typeof isvalid)
console.log(typeof value)
console.log(typeof id)

/*
null - null means intentionally empty, 
undefined - undefined means not assigned, 
typeof - its operator used to check a value's data type.

typeof - typeof null returns object, and 
typeof undefined returns undefined.
*/
// ------------ Non-Primitive-------------
/*
Non-Primitive Data Type
- Object
- Array
- functions
*/
let arr = [10,20,30];         
let person = {
    name : "Anjali",  // : -colon , property name and value
    age : 30
}



console.log(arr)         //[ 10, 20, 30 ]
console.log(typeof arr)    //object

console.log(person)         //{ name: 'Anjali', age: 30 }
console.log(typeof person)   //object