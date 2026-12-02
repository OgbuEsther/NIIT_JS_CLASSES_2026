// let x = 50;
// let y = 10;

// console.log(x - y);
// console.log(x + y);
// console.log(x / y);
// console.log(x * y);
// console.log(x % y);
// console.log(typeof ("5" + 2));

// let num = "42px";
// console.log(typeof Number("42"));
// console.log(Number("42"));
// console.log(Number(num));
// console.log(parseInt(num));
// console.log(parseFloat("3.5kg"));
// console.log(String(42));
// console.log(Number.isNaN("42"));

// console.log((3.14159).toFixed(2));
// console.log((1250000).toLocaleString());
// console.log(Number.isInteger(4.2));
// console.log((42).toString());

  
// 0.37… any number from 0 up to (not including) 1 
// A dice roll: 1 to 6 
const roll = Math.floor(Math.random() * 6) + 1; 
console.log("this is the dice num  " + roll)
// A random item from an array 
const tips = ["Drink water", "Take a break", "Stretch"]; 
const pick = tips[Math.floor(Math.random() * tips.length)];