class Parent {
  constructor() {
    console.log("Inside parent constructor");
  }
}
class Child extends Parent {
  constructor() {
    super();
    console.log("Inside child constructor");
  }
}
const c = new Child();

/*
output
Inside parent constructor
Inside child constructor
*/

/*
super: 
- super must be 1st statmentin js
- const c = new Child();
- get error: Must call super constructor in derived class 
             before accessing 'this' or returning from derived
             constructor
-can resolve adding super() method in child constr AT 1st statment
*/

console.log("-----------------------------------------");
class ParentNew {
  constructor(name, age) {
    console.log("Inside parent constructor");
    console.log("Parent::", name, age);
  }
}
class ChildNew extends ParentNew {
  constructor(name, age) {
    super(name, age);
    console.log("Inside child constructor");
    console.log("Child::", name, age);
  }
}
const c1 = new ChildNew("Anju", 30);
/*
output:
Inside parent constructor
Parent:: Anju 30
Inside child constructor
Child:: Anju 30
*/