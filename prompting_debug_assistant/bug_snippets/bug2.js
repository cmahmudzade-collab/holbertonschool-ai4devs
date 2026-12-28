function calculateAverage(numbers) {
    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }

    let average = total / 2;

    return average;
}

const numbers = [10, 20, 30];

console.log("Numbers:", numbers);
console.log("Average:", calculateAverage(numbers));
