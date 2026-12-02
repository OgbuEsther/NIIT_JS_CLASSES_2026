for (let i = 1; i <= 5; i++) {
  console.log("Lap " + i);
}

for (let x = 0; x <= 72; x++) {
  console.log("this is x", x);
  console.log(`2 * ${x} = ${x * 2}`);
}

const offenders = ["Shina", "Zep", "Adeife", "Juwon", "Henry"];

for (let names = 0; names <= offenders.length; names++) {
  console.log("Malt :" + offenders[names]);
}

//while loop
let count = 30;
while (count > 18) {
  console.log("you are permitted to enter:  ", count);
  count--;
}

//Write a for loop that prints numbers from 1 to 10.

let i = 1;
while (i <= 10) {
  console.log("this is: ", i);
  i++;
}

//Write a for loop that prints all even numbers between 1 and 20.
let x = 2;
while (x <= 20) {
  console.log(x);
  x += 2;
}

//Write a for loop that prints numbers from 10 down to 1.
let y = 10;
while (y >= 1) {
  console.log(y);
  y--;
}
