// A function that takes a function = higher-order
function calculate(a, b, c, operation) {
  return operation(a, b, c);
}
console.log(calculate(5, 3, 2, (x, y, z) => x + y - z));
console.log(calculate(5, 3, 2, (x, y, z) => (x / y) * z));
console.log(calculate(5, 3, 2, (x, y, z) => (x * y) % z));
