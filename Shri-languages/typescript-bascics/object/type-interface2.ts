console.log("---------- Interface ----------");
interface StudentForm {
  name: string;
  age: number;
  address: string;
  postalCode?: number;
}
let studentInf: StudentForm = {
  name: "Anjali",
  age: 33,
  address: "Pune",
};
console.log(studentInf);

console.log("----------------- Type --------------------");

type StudentsType = {
  name: string;
  age: number;
  city: string;
  isValid: boolean;
  postalCode?: number;
};

let studentType: StudentsType = {
  name: "Anjali",
  age: 33,
  city: "Pune",
  isValid: true,
  postalCode: 3212,
};

console.log(studentType);

console.log("--------Difference 1 bet type and interface --------");

console.log("----------type-----------");
type Student1 = {
  name: string;
};
type Student2 = Student1 & {
  age: number;
};
let studentsType1: Student2 = {
  name: "Anju",
  age: 200,
};
console.log(studentsType1);

console.log("----------interface-----------");
interface Person {
  name: string;
}
interface Employee extends Person {
  age: 300;
}

let empInterface: Employee = {
  name: "Uma",
  age: 300,
};
console.log(empInterface);

console.log("--------Difference 2 bet type and interface --------");
console.log("----------interface-----------");
//duplicate interface
interface Int1 {
  prop1: string;
  prop2: number;
}

interface Int1 {
  prop3: string;
  prop4: number;
}
let propInterface: Int1 = {
  prop1: "Anjali",
  prop2: 32,
  prop3: "Shri",
  prop4: 22,
};
console.log(propInterface);

//cnt duplicate type
console.log("----------type-----------");
type Type = {
  property1: string;
  property2: number;
};
/*
type Type = { 
  property3: string;
  property4: number;
};
*/

type status = "Success" | "error" | "forbidden" | "not loading";

let statusObj: status;
statusObj = "error";

console.log(`type using variable: ${statusObj}`);

//similar using function
function getStatus(st: status) {
  if (st === "Success") console.log("status success");
  if (st === "error") console.log("status error");
  if (st === "not loading") console.log("status not loading");
}

getStatus("Success");
