//Object is a collection of key value pair

//Object are variable that can store both values and functions
//values are stored as key: value
//functions are stored as key: function()

const person = {
  name: `Anjali`,
  age: 22,
  city: `Pune`,
};
console.log(person);

//key : property name
//value : data stored          --> key-map

//why Objects are needed
// easy to maintain
// Relationship between the data i.e name: 'anjali'

console.log(`---------------Accesing Object Properties -------------`);
//1. Dot Notations
//2. Using Bracket Notations

const person1 = {
  name: `Anjali`,
  age: 22,
  city: `Pune`,
  "full name": "Anjali Singam",
};
console.log(person1.age);
// console.log(person1.full name) // invalid
console.log(
  `The person name is: ${person1.name} and age is ${person1.age}, lives in city ${person1.city}.`,
);

//2. Using Bracket Notations
console.log(person1["city"]); //in object always key is a string
console.log(person1["age"]);
console.log(person1["full name"]);
console.log(person1["Full Name"]); //undefined  --> bcz this key is not present to find value

console.log(
  `--------------- Objects inside Object (Nested Objects) -------------`,
);

let myObj = {
  name: "Anjali",
  age: 22,
  city: "Pune",
  colors: {
    color1: "Red",
    color2: "Black",
    color3: "White",
  },
};
console.log(myObj.colors);
console.log(myObj.colors.color1);

console.log(myObj.colors["color2"]);
console.log(myObj.colors["car1"]); //undefined --> there is not car1 as a key
console.log(myObj["colors"]["color3"]);

let variabale = myObj.colors; //Store obj inside one variables
console.log(variabale);

console.log(`--------------- Array inside object -------------`);

const student = {
  name: ["Anjali", "Nayana", "Abhinay"],
  id: [1, 2, 3],
  employee: "Wipro",
};

console.log(student.name);
console.log(student.id);

console.log(student.name[0]);
console.log(student["name"][0]);

console.log(`--------------- Function inside object -------------`);
const car = {
  name: "BMW",
  start: function () {
    console.log("Inside function");
    return 10;
  },
  getCountry() {
    console.log("Inside function without stored in variable");
  },
};

console.log(car.start());
console.log(car.getCountry());

console.log(car["start"]());
console.log(car["getCountry"]());

console.log(car.start); //[Function: start]
console.log(car.start()); // Inside function  undefined ---> gets "undefined" bcz we are not returning any value
console.log(car.start()); // Inside functi  10

car.getCountry(); //Inside function without stored in variable --> we dnt get "undefined" here
console.log(car.getCountry()); //Inside function without stored in variable , undefined
