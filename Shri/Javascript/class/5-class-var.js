/*------------------Variable----------------- */
/*
Class:
- class is an object in JS
- so we need to use this keyword to specify that carName and carColour are reference of this car
*/
/*-------------way 1-------------- */
class Cars {
  carName;
  carColour;
  constructor(names, colour) {
    console.log("Im in constructor");
    this.carName = names;
    this.carColour = colour;
  }
  getCarDetails() {
    console.log("Im in method");
    console.log(this.carName);
    console.log(this.carColour);
  }
}

const car1 = new Cars("BMW", "Black");
car1.getCarDetails();
//const car2 = new Cars("TATA", "White");

/*
output:
Im in constructor
Im in method
BMW
Black
*/

/*----------------Way 2------------------ */
class Employee {
  name;
  age;
  constructor(name, age) {
    console.log("Im in constructor");
    this.name = name;
    this.age = age;
  }
  getEmployeeDetails() {
    console.log(this.name);
    console.log(this.age);
  }
}
const emp = new Employee("Cherry", 2);
emp.getEmployeeDetails();

/*
output:
Im in constructor
Cherry
2
*/
/*----------------Way 3------------------ */
class Tester {
  constructor(name, id) {
    console.log("im in constructor");
    this.name = name;
    this.id = id;
  }
  getTesterDetails() {
    console.log(this.name);
    console.log(this.id);
  }
}
const t1 = new Tester("Emma", 1003);
t1.getTesterDetails();
const t2 = new Tester("willam", 2003);
t2.getTesterDetails();
/*
output:
im in constructor
Emma
1003
im in constructor
willam
2003
*/
