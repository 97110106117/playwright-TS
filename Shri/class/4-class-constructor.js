/*-----------how to get diff data for each student------*/
/*
constructor:
- constructor is a special typeof method which is used to initialize the objects
- whenever we create an object of class, the constructor is called automatically
*/
/* Java :
   public Student(){
 
   }
  */

/*------------------Constructor----------------- */
class student {
  constructor(name, age) {
    console.log("I am inside constructor");
    console.log(name);
    console.log(age);
  }
}

const st1 = new student("Anju", 10);
const st2 = new student("Rupali", 20);
