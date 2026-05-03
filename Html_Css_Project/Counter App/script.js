const counter = document.querySelector("#counter");

const increment = () => {
  // get the value from UI
  let counterVal = parseInt(counter.innerText); //convert string to int using parseInt
  // update the value
  counterVal++;
  // set the value into UI again
  counter.innerText = counterVal;
};

const decrement = () => {
  let counterVal = parseInt(counter.innerText);
  counterVal--;
  counter.innerText = counterVal;
};