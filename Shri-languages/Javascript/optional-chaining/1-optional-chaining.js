const user = {
  name: "Anjali",
  //address: {
  //  city: "Pune",
  //},
};

console.log(user.name); //Anjali
//console.log(user.address.city); //Pune

// if address doesn't exist
//console.log(user.address.city);
/*
 TypeError: Cannot read properties of undefined (reading 'city')
e.g 
Q.if i click on button - background there was a typeError n UI failed
- it means u missed something but trying to access,then we get typeError

solution : 
- instead of showing error on UI we can provide values as 'undefined'
- use optional chaining to avoid this typeError msg n failing UI

Note:
 - address can be dynamic not static 
 - use '?' to avoid unkwon values
 */

const users = {
  name: "Anjali",
  address: {
    city: "Pune",
  },
};

console.log(user.address?.city); // undefined

console.log("----------- old way ---------------");

//old way (Before optional chaining)
if (user && user.address && user.address.city) {
  console.log("Condition pass");
} else {
  console.log("Condition fail");
}
//Condition fail

console.log("----------- New way ---------------");
//New way : Optional chaining(?)
console.log(user.address?.city); // undefined

console.log("----------- With Array ---------------");

const user1 = [
  //{ name: "Anju", age: 30 },
  //{ name: "Cherry", age: 3 },
];

//console.log(user1[0].name); //Anju
//console.log(user1[1].name); //Cherry

console.log(user1[0]?.name); //undefined
console.log(user1[1]?.name); //undefined

console.log("----------- With Function ---------------");

const user2 = {
  getData: function () {
    return " Hello JS ";
  },
};

//console.log(user2.getData()); // Hello JS
console.log(user2.getData?.()); // undefined
