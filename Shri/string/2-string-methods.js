console.log(`---------------- String Methods -------------------`);

let strName = "Anjali";
console.log(strName.charAt(0));   //A
console.log(strName[0]);           //A

console.log(strName.toLowerCase());  //anjali   
console.log(strName.toUpperCase());  //ANJALI

// remove spaces
let strName1 = "  Anjali  ";
let strName2 = "  Anjali";
let strName3 = " Anjali  ";
 
console.log(strName.trim());          //Anjali
console.log(strName.trimStart());
console.log(strName.trimEnd());

console.log(`---------------- Searching -------------------`);

let courseName = `JavaScript`;
console.log(courseName.includes(`Script`));  //true
console.log(courseName.startsWith(`Java`));  //true
console.log(courseName.endsWith(`Script`));  //true

console.log(`---------------- count vowels -------------------`);
//vowels = a,e,i,o,u
let str2 = "umanjali";
let vowels = `aeiou`;
let count = 0;
for(let i = 0; i <str2.length; i++){
    let char = str2[i];
    if(vowels.includes(char)){
        count++
    }
}
console.log(`count of vowels : ${count}`); //4
console.log(`-------------------------------`);

//umanjali
console.log(str2.indexOf("u"));  //0
console.log(str2.indexOf("m"));  //1
console.log(str2.lastIndexOf("a"));  //5
console.log(str2.indexOf("a",4));  //5
console.log(str2.indexOf("v"));     //-1   --> it will not give error where v is not there in my name













