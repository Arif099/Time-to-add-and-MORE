// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

function add(x, y) {
  const sum = x + y;
  return sum;
}

const added = add(1, 2);
console.log(added);

function substract(x, y) {
  const diff = x - y;
  return diff;
}

const subtracted = substract(1, 2);
console.log(subtracted);

function divide(x, y) {
  const quotient = x / y;
  return quotient;
}

const divided = divide(1, 2);
console.log(divided);

function multiply(x, y) {
  const product = x * y;
  return product;
}

const multiplied = multiply(1, 2);
console.log(multiplied);
