function isArrayOrderedDescending(array) {
    for (let i = 0; i < array.length - 1; i++) {
        if (array[i] < array[i + 1]) {
            return false;
        }
    }
    return true;
}

function displayArrayInReverse(array) {
    for (let i = array.length - 1; i >= 0; i--) {
        console.log(array[i]);
    }
}

function findFirstViolationIndex(array) {
    for (let i = 0; i < array.length - 1; i++) {
        if (array[i] < array[i + 1]) {
            return i + 1;
        }
    }
    return -1;
}

// Example usage:
const array1 = [10, 8, 5, 3, 1];
if (isArrayOrderedDescending(array1)) {
    displayArrayInReverse(array1);
} else {
    const violationIndex = findFirstViolationIndex(array1);
    console.log("Index of the first element that violates the order:", violationIndex);
}

const array2 = [5, 7, 3, 9, 11];
if (isArrayOrderedDescending(array2)) {
    displayArrayInReverse(array2);
} else {
    const violationIndex = findFirstViolationIndex(array2);
    console.log("Index of the first element that violates the order:", violationIndex);
}