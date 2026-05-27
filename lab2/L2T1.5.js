function calcU(x, y, z) {
    const uNumerator = Math.max(x, y) + Math.max(x + y, z);
    const uDenominator = Math.pow(Math.max(0.5, x + z), 2);
    return uNumerator / uDenominator;
}

// Example usage:
console.log(calcU(1, 2, 3)); // Output: 0.3125