//Object is just collecton of key-value pairs

let student: { name: string; age: number; city: string } = {
  name: "Anjali",
  age: 30,
  city: "Pune",
};
student.age = 80;
console.log(student);

console.log("----------Optional Properties----------");
let studentopt: { name: string; age: number; city?: string } = {
  name: "Anjali",
  age: 30,
};
console.log(studentopt);

let studentopt1: { name: string; age: number; city?: string } = {
  name: "Anjali",
  age: 30,
  city: " Solapur",
};
console.log(studentopt1);
