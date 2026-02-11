
console.log("calling sum.js from app.js");
var msg = 'hello sum js';
function calculateSum(a, b) {
  const sum = a + b;
  console.log('The sum is: ' + sum);
}

module.exports = {msg,calculateSum}; 
