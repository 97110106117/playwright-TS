/*what is class?
- Class is a blueprint to create multiple objects
*/
/*------------ way 1 of creating object--------------- */
const student1 = {
  name: "Anjali",
  age: 20,
  greet() {
    console.log("inside greet function");
  },
};

const student2 = {
  name: "Anjali",
  age: 20,
  greet() {
    console.log("inside greet function");
  },
};
/*
problem
- if we need 1000 students, we need to create different object
- we are repeating code again n again 
- creating class is solution
*/

//-------------------class-----------------------

/*
- function keyword is not required for funcitons in class
- let,const are not required in class for variable
- can provide any file name 
 */

class student {
  // properties
  name = "Anjali";
  age = 20;

  //method
  greet() {
    console.log("inside greet method");
  }
}
// how to create object of class?
// java : student st = new student();

const st1 = new student();
//class -> keyword
// new -> used to create an object
console.log(st1.age);
console.log(st1.name);
st2.greet();

const st2 = new student();
console.log(st2.age);
console.log(st2.name);
st2.greet();

//same output for both object creation
