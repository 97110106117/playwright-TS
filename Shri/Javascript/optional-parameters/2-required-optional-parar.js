/*
name - required param
role - optional param
*/

function createUser(name, role = "User") {
  console.log(name + " ---> " + role);
}

createUser(); //undefined ---> User
createUser("Anjali", "Admin"); //Anjali ---> Admin
createUser("Anjali"); // Anjali ---> User

console.log("--------- Optional Param with Arrow function ----------");
const greets = (name = "User") => {
  console.log("Welcome" + name);
};
greets(); // Welcome User
greets("Anjali"); // Welcome Anjali

console.log("-------------- Use in Automation -----------------");
function login(username, passwrod, rememberMe = false) {
  console.log("username: " + username);
  console.log("passwrod: " + passwrod);
  console.log("Remember Me: " + rememberMe);
}

login("Admin", 123, true);
/*
output:
username: Admin
passwrod: 123
Remember Me: true
*/

login("Admin", 123);
/*
output:
username: Admin
passwrod: 123
Remember Me: false
*/
