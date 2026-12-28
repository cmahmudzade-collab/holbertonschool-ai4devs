function displayNumbers(numbers) {
    console.log("List of numbers:");

    for (let i = 0; i <= numbers.length; i++) {
        console.log(numbers[i]);
    }
}

function main() {
    const numbers = [1, 2, 3, 4, 5];

    displayNumbers(numbers);
}

main();
