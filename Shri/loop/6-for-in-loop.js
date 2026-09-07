const arr = [10,20,30];

//key will have index not actual value
for (const key in arr) {
   console.log(key);                    //index value = 0,1,2
   console.log(arr[key]);                //10,20,30
}

//ctrl+shift+P
console.log("---------using object-------");

const user = {
    name: 'Anjali',
    age: 20
};

for (const key in user) {
    console.log(user[key]);
}
