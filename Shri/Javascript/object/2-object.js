console.log(`----------------- Add -------------------`);
const person = {
  name: "Nakshatra",
  age: 1,
};
person.city = "Pune";
person["country"] = "India";

console.log(person);

console.log(`----------------- Update -------------------`);
person.country = "UK";
console.log(person);

console.log(`----------------- Delete -------------------`);
delete person.country;
console.log(person);

console.log(`--------------- Check if person is exist -----------------`);
const person1 = {
  name: "Nakshatra",
  age: 1,
  fullName: "Nakshatra Alle",
};
let isExist = "fullName" in person1;
let exist = "fullName1" in person1;

console.log(isExist); //ture
console.log(exist); // false

console.log(`--------------- Function Inside Object -----------------`);
const person2 = {
  name: "Nakshatra",
  age: 1,
  getCountry() {
    console.log("Inside Function");
  },
};
person2.getCountry(); //Inside Function

console.log(`--------------- this keyword inside object -----------------`);

//this refers to object that is calling the method
const person3 = {
  name: "Rohit",
  age: 20,
  getName() {
    let name = "Shri";
    console.log(name);
    console.log(this.name);
    console.log(this.age);

    function getAge() {
      let age = 30;
      console.log(this.age);
    }
  },
};
person3.getName(); // Shri Rohit
console.log(person3.getName()); //Shri Rohit  undefined

console.log(person3["getName"]()["getAge"]());
