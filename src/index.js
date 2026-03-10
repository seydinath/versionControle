const calculator = require("./calculator");

function runDemo() {
  console.log("Demo calculatrice:");
  console.log(`2 + 3 = ${calculator.add(2, 3)}`);
  console.log(`8 - 5 = ${calculator.subtract(8, 5)}`);
  console.log(`4 * 6 = ${calculator.multiply(4, 6)}`);
  console.log(`12 / 3 = ${calculator.divide(12, 3)}`);
}

if (require.main === module) {
  runDemo();
}

module.exports = {
  runDemo
};
