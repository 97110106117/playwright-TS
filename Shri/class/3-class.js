/*-------------without using default---------------- */
import { Employee } from "./2-class.js";

const emp = new Employee();
console.log(emp.name);
emp.greet();

/*------------using default---------------- */
import Cars from "./2-class.js";

const car = new Cars();
console.log(car.name);
car.getName();
