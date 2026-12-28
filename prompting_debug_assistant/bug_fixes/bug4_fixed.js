const assert = require("assert");

function displayNumbers(numbers) {
    console.log("List of numbers:");

    for (let i = 0; i < numbers.length; i++) {
        console.log(numbers[i]);
    }

    return numbers;
}

function main() {
    const numbers = [1, 2, 3, 4, 5];
    const result = displayNumbers(numbers);

    assert.deepStrictEqual(result, [1, 2, 3, 4, 5]);

    console.log("Test passed!");
}

main();
