// Implementation 1: Function prints the result directly
function basicSubtraction1(numberOne, numberTwo) {
    const result = numberOne - numberTwo;
    console.log("The result of subtraction is: ", result);
}

// Example usage:
basicSubtraction1(10, 5); // Output: The result of subtraction is: 5

// Implementation 2: Function returns the result, result message prints in main program
function basicSubtraction2(numberOne, numberTwo) {
    return numberOne - numberTwo;
}

// Example usage:
const result = basicSubtraction2(10, 5);
console.log("The result of subtraction is: ", result); // Output: The result of subtraction is: 5
