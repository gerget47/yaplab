function sumSinusSequence(n) {
    if (n === 1) {
        return 1; // Base case: first member of the sequence is 1
    } else {
        // Calculate the sum of all previous members of the sequence
        let sum = 0;
        for (let i = 1; i < n; i++) {
            sum += sumSinusSequence(i);
        }
        // Calculate the sine of the sum and return it
        return Math.sin(sum);
    }
}

// Example usage:
console.log(sumSinusSequence(1));
console.log(sumSinusSequence(2));
console.log(sumSinusSequence(5));
