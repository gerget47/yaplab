function findMedian(arr1, arr2) {
    const mergedArray = arr1.concat(arr2);    
    mergedArray.sort((a, b) => a - b);

    const length = mergedArray.length;
    const mid = Math.floor(length / 2);

    if (length % 2 === 0) {
        // If the length is even, average the middle two elements
        return (mergedArray[mid - 1] + mergedArray[mid]) / 2;
    } else {
        // If the length is odd, return the middle element
        return mergedArray[mid];
    }
}

const arr1 = [1, 2, 5, 4, 6];
const arr2 = [8, 2, 5, 9, 5];

const median = findMedian(arr1, arr2);
console.log("Median:", median); // Output: Median: 5
