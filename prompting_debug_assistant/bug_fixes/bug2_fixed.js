const assert = require("assert");

function calculateAverage(numbers) {
    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }

    let average = total / numbers.length;

    return average;
}

const numbers = [10, 20, 30];
const result = calculateAverage(numbers);

assert.strictEqual(result, 20);

console.log("Numbers:", numbers);
console.log("Average:", result);
console.log("Test passed!");
