function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function createRandomArray(length, min, max) {
    const array = [];
    for (let i = 0; i < length; i++) {
        array[i] = getRandomInt(min, max);
    }

    return array;
}

function findMaxIndex(array) {
    let maxIndex = 0;
    for (let i = 1; i < array.length; i++) {
        if (array[i] > array[maxIndex]) {
            maxIndex = i;
        }
    }
    return maxIndex;
}

function findMinIndex(array) {
    let minIndex = 0;
    for (let i = 1; i < array.length; i++) {
        if (array[i] < array[minIndex]) {
            minIndex = i;
        }
    }
    return minIndex;
}

function swap(array, index1, index2) {
    const temp = array[index1];
    array[index1] = array[index2];
    array[index2] = temp;
}

// Create an array filled with random numbers
const array = createRandomArray(10, 1, 100);
console.log("Original Array:", array);

// Find the index of the maximum and minimum values
const maxIndex = findMaxIndex(array);
const minIndex = findMinIndex(array);

// Swap the maximum and minimum values
swap(array, maxIndex, minIndex);
console.log("Array after swapping max and min values:", array);