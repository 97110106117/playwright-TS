/*
Rest Parameter
- we use 3 dots (...variableName) for rest parameter
- rest parameters needs to be declared at last
*/

function getNumbers(numbers: number[]) {
  for (const values of numbers) {
    console.log(values);
  }
}
getNumbers([100, 200, 300]); //100 200 300

console.log("-------Using rest parameter------");
function getDetails(...numbers: number[]) {
  console.log(numbers);
}

//100,200,300 ---> [100,200,300]
getDetails(100, 200, 300); //100 200 300

function getData(mesg: string, ...names: string[]) {
  for (const values of names) {
    console.log(`${mesg}-- ${values}`);
  }
}

//"Hello", "Anju", "Nisha", "Pandu"-------------> Hello [ 'Anju', 'Nisha', 'Pandu' ]
getData("Hello", "Anju", "Nisha", "Pandu");
/*
o/p
Hello-- Anju
Hello-- Nisha
Hello-- Pandu
*/