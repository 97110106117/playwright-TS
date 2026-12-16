
function reverseString(str){
    let revStr = "";
    for(let i = str.length-1; i >= 0; i--){
        revStr = revStr + str.charAt(i);
    }
    return revStr;
}
const reverseStr = reverseString("Anjali");
console.log(reverseStr);
