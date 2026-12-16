//we can have only one constructor in class
// not allowed many constr

class Employee {
  constructor() {
    console.log("0 para constructor");
  }
  /*
 constructor(name,age){
  console.log("multi para constructor");
  console.log(name);
  console.log(age);
 }
   constructor(name,age,id){
  console.log("multi para constructor");
  console.log(name);
  console.log(age);
    console.log(id);

 }
  */
}

const emp = new Employee(); //0 para constructor

//const emp1 = new Employee("Anju", 30);
