console.log(`---------------- String Methods -------------------`);

let strName = "Anjali";
console.log(strName.charAt(0)); //A
console.log(strName.charAt(4));   //l

console.log(strName[0]); //A    using array
console.log(strName[5]);  //i

console.log(strName.toLowerCase()); //anjali
console.log(strName.toUpperCase()); //ANJALI

// remove spaces
let strName1 = "  Anjali  ";
let strName2 = "  Anjali";
let strName3 = " Anjali  ";

console.log(`---------------- Trimming -------------------`);
console.log(strName.trim()); //Anjali
console.log(strName.trimStart());
console.log(strName.trimEnd());

console.log(`---------------- Searching -------------------`);

let courseName = `JavaScript`;
console.log(courseName.includes(`Script`)); //true
console.log(courseName.startsWith(`Java`)); //true
console.log(courseName.endsWith(`Script`)); //true

console.log(`---------------- count vowels -------------------`);
//vowels = a,e,i,o,u
let str2 = "umanjali";
let vowels = `aeiou`;
let count = 0;
for (let i = 0; i < str2.length; i++) {
  let char = str2[i];
  if (vowels.includes(char)) {
    count++;
  }
}
console.log(`count of vowels : ${count}`); //4
console.log(`--------------indexof -----------------`);

//umanjali
console.log(str2.indexOf("u")); //0
console.log(str2.indexOf("m")); //1
console.log(str2.lastIndexOf("a")); //5
console.log(str2.indexOf("a", 4)); //5
console.log(str2.indexOf("v")); //-1   --> it will not give error where v is not there in my name

console.log(`-------------- Substring -----------------`);
let name1 = "Anjali";
name1 = name1.substring(0,3); ' 
console.log(`-------------- Extract number from string -----------------`);
let num = "$1,23,45,00";
let num1 = num.replace(/[^0-9]/g,"");
console.log(num1);
//[^0-9]
//[^] : not
//[0-9] : allow numbers from 0-9
//[^0-9] : Any character that is not digit
// g : Global -> to apply reg ex for entire string

