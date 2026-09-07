console.log("--------------1.Arithmetic Operator-----------");

// +  Addition
// -  Substraction
// *  Multiplication
// /  Division
// %  Modulus (Reminder)
//**  Exponentiation
//++  Increment
//--  Decrement

let ageShri = 20;
let ageAnju = 10;
console.log(ageShri + ageAnju);
console.log(ageShri - ageAnju);
console.log(ageShri * ageAnju);
console.log(ageShri / ageAnju);
console.log(ageShri % ageAnju);
console.log(ageShri ** ageAnju);  //10240000000000


let x = 10;
console.log(x++);   //x=10 -> 11  
console.log(++x);   //x=12  
console.log(x--);   //x=12 -> 11
console.log(--x);   //x=10
console.log(x);    //10

console.log("--------------2.Assignment Operator-----------");

// +=      x += y      x = x + y
// -=
// *=
// /=
// %=
// **=

let y1 = 5;
let y2 = 2;

 console.log(y1 /= y2);  // y1 = y1 + y2 //7
 console.log(y1 -= y2);  // y1 = y1-y2  // 3
 console.log(y1 *= y2);  
 console.log(y1 /= y2);  
 console.log(y1 %= y2);  
 console.log(y1 **= y2); // 25
 

console.log("--------------3.Comparsion Operator-----------");

// ==    -> loose check -> coersion - convert string -> number 
// ===    ->  strickly checks types as well
// !=
// !==
// >
// <
// >=
// <=

let z1 = 6;
//let z2 = 6;
let z2 = "6";
console.log(typeof z1);   // number
console.log(typeof z2);   // string

console.log(z1 == z2);  //Loose comparsion// true, true => coercion -> string convert into number
console.log(z1 === z2); //Strict comparsion /// true, false => it will compare type as well

console.log(z1 != z2);  //Loose comparsion// false, false
console.log(z1 !== z2); //Strict comparsion// false , true 

const p1 = 10;
const p2 = 20;
console.log(p1 > p2);  // false
console.log(p1 < p2);  // true
console.log(p1 >= p2);  //false
console.log(p1 <= p2);  // true

console.log("--------------4.logical Operator-----------");

// &&
// ||
// !

const q1 = 10;
const q2 = 20;
// true , true =>  true
// false, false => false
// true , false => false
// false, true => false
console.log(q1 < q2 && q1 == 10);   // true , true => true
console.log(q1 > q2 && q1 != 10);   // false , false => false
console.log(q1 < q2 && q1 != 10);   // true , false => false
console.log(q1 > q2 && q1 == 10);   // false , true => false

console.log("--------------5.Ternary Operator-----------");

let age = 20;

if(age > 18){
    console.log(
        "Major"
    );
}else {
    console.log("Minor");

}

//------5.Ternary Operator ways ----------------
age >= 18 ? console.log("Major") : console.log("Minor");
let ageStatus = age >=18 ? "Major" : "Minor";
console.log(ageStatus);

console.log("--------Type of Operator-------");

console.log(typeof "Anju");                     // string
console.log(typeof 123);                        // number
console.log(typeof new String("anjali"));       //Object

console.log("-------- + Operator-------");
console.log("1" + 2 + 3);  // 15

console.log("-------- - * / Operator-------");

console.log("10" - 2); //8 -> only + will do concatenation, other operator will do converstion
console.log("10" * 2); // 20
console.log("10" / 2); // 5
console.log("10" + 2); // 102

console.log("------ == Operator-------");

console.log(0 == false); //true
console.log(0 === false); //false

// == does type coercion
// === does Strick comparsion(value + type)



