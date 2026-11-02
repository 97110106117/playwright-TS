//How can we pass function as an argument to another funciton

function getData1() {
  console.log("Inside getData1 function");
}
function getData2() {
  console.log("Inside getData2 function");
}
function processData(callBackFn1, callBackFn2) {
  //callBackFn1();
  callBackFn2();
  console.log("After call back");
}

processData(getData1, getData2);
//as an argument we are passing getData funciton inside processData function

/*
Inside getData1 function
Inside getData2 function
After call back
*/

console.log(
  "-----------Passing whole function inside function as an argument-----------",
);
function processData2(callBack) {
  callBack();
}
processData2(function get() {
  console.log("Inside");
}); //Inside

console.log("----- Arrow Function -----");
const demo = () => {
  console.log("Inside arrow function");
};
function processData3(fn) {
  fn();
}
processData3(demo);

console.log("---Passing Arrow Function directly---");
function processData4(fn) {
  fn();
}
processData4(() => {
  console.log("Inside arrow function using direct way");
});

console.log("-------setTimeOut------");
setTimeout(() => {
  console.log("Inside setTimeOut function");
}, 5000);

//Inside setTimeOut function
// we get value after 5000 sec 