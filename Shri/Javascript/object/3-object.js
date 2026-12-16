const actual = { x: 1 }; //abc123
const expected = { x: 1 }; //abc456  addresses are not same
console.log(actual == expected); // false
console.log(actual === expected); // false

const strActual = JSON.stringify(actual);
const strExpected = JSON.stringify(expected);
console.log(strActual); //{"x":1} Object got converted to string
console.log(strActual == strExpected); //true
console.log(strActual === strExpected); //true

console.log("-----------------------------");
const num = { name: "Anju", age: 12 };
for (let key in num) {
  console.log(num[key]); //Anju,12
}

console.log("-----------------------------");
const user1 = { name: "Anju", age: 22 };
let userKeys = Object.keys(user1);
console.log(userKeys); // [ 'name', 'age' ]

let userValues = Object.values(user1);
console.log(userValues); //[ 'Anju', 22 ]

let userEnteries = Object.entries(user1);
console.log(userEnteries); //[ [ 'name', 'Anju' ], [ 'age', 22 ] ]

console.log("--------------Object Destructuring ---------------");
// Destructure - Take name and age from user2 object and create variables with those names.

const user2 = { username: "Nisha", password: "Pune@12" };

//Instead of this
console.log(user2.username);
//or
let pwd = user2.password;
console.log(pwd);

//Use this approach
const { username, password } = user2;
console.log(username);
console.log(password);

//const { username } = user2;
//console.log(username); // Nisha

console.log("-------------- Inner Object ---------------");
const userData = {
  newFormData: {
    firstName: "anjali",
    lastName: "Singam",
    city: "Pune",
    country: "INDIA",
    data: {
      data1: "value1",
      data2: "value2",
    },
  },
  updatedFormData: {
    firstName: "anjali_updated",
    lastName: "Singam_updated",
    city: "Pune_updated",
    country: "INDIA_updated",
  },
};
console.log(userData.newFormData.data.data1);
console.log(userData.newFormData["firstName"]);
