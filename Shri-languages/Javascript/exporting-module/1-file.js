/*
module:-
 - Every js is created as module

Exports:-
 - syntax-> module.exports = { name };
 - exports an object containing the name property
*/

const name = "Umanjali";

function getName() {
  console.log("Inside getName function");
}

//exports an object containing the name property.
module.exports = { name, getName };
