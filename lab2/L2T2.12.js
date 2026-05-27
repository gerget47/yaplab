let array = [10, 8, -5, 4, -1];
console.log(array);

for (let i = 0; i < array.length; i++) {
    if (i % 2 !== 0 && array[i] > 0) {
        array[i] *= 3;
    } else if (i % 2 == 0 && array[i] < 0) {
        array[i] /= 5;
    }
}
console.log(array);