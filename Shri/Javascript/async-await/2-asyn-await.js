function getData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data received");
    }, 2000);
  });
}

async function displayData() {
  console.log("A");

  let result = await getData();
  
  console.log(result);
  console.log("B");
}
displayData();
