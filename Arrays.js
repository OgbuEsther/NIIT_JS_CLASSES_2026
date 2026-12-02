let names = ["Ayomi", "Ayo", "Victor", "Praise"];

console.log(names[3]);
console.log(names.length);

//array methods
/*pop , push , shift , unshift */
console.log(names.pop());
console.log(names.push("Juwon"));
console.log(names.unshift("Jeff"));
console.log(names.shift());
console.log("this is the new names list :  " + names);

//higher order array methods
const products = [
  { name: "Rice", price: 45000, inStock: true },
  { name: "Beans", price: 12000, inStock: false },
  { name: "Garri", price: 8000, inStock: true },
  { name: "Yam", price: 6500, inStock: true },
];

products.forEach((p) => {
  console.log(p.name);
});
products.forEach((p) => {
  console.log(p.inStock === true);
});

products.forEach((p, i) => {
  console.log(`${i + 1}. ${p.name}`);
});

let arrOfNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
arrOfNums.forEach((num) => {
  console.log(num * 2);
});

//MAP METHODS
const getAllNamesOfProducts = products.map((p) => p.name);
const getAllPricesOfProducts = products.map((p) => {
  return p.price;
});
console.log(getAllNamesOfProducts);
console.log(getAllPricesOfProducts);

const multiply = arrOfNums.map((num) => num * 2);
console.log(multiply);

const name = ["Esther", "Blessing", "Steph", "Aanu"];
const appendName = name.map((name) => `NIIT_IKD_${name}`);
console.log(appendName);

const Places = [
  {
    city: "Lagos",
    Population: 2300000,
  },
  { city: "Abuja", Population: 100000 },
  { city: "Abk", Population: 50000 },
  { city: "ibadan", Population: 1200000 },
];
const cities = Places.map((place) => place.city);
console.log(cities);
const getPopulation = Places.map((place) => place.Population);
console.log(getPopulation);

const getCity = Places.map((place) => `NIGERIA_${place.city}`);
console.log(getCity);

//filter methods
const inStockProducts = products.filter((p) => p.inStock === true);
console.log(inStockProducts);

const populatedCity = Places.filter((el) => {
  return el.Population >= 300000;
});
console.log(populatedCity);

const cheap = products.filter((p) => p.price < 10000);
const available = products.filter((p) => p.inStock);
const results = products.filter((p) =>
  p.name.toLowerCase().includes(p.name.toLowerCase()),
);
console.log(available);
console.log(cheap);
console.log(results);

console.log("This is me testing to git!!!!")