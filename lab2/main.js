// Функции 

// Задание 1
console.log("Задание 1");
function basicSubtraction1(numberOne, numberTwo) {
    const result = numberOne - numberTwo;
    console.log("The result of subtraction is: ", result);
}
basicSubtraction1(10, 5);

function basicSubtraction2(numberOne, numberTwo) {
    return numberOne - numberTwo;
}
const result = basicSubtraction2(10, 5);
console.log("The result of subtraction is: ", result);

// Задание 2
console.log("\nЗадание 2");
function greeting(age) {
    if (age < 18) {
        console.log("Привет, малыш!");
    } else {
        console.log("Здравствуйте, юноша!");
    }
}
greeting(15);
greeting(20);

// Задание 3
console.log("\nЗадание 3");
function maxOfThree(num1, num2, num3) {
    return Math.max(num1, num2, num3);
}
console.log(maxOfThree(10, 5, 8));
console.log(maxOfThree(-3, 0, 6));
console.log(maxOfThree(100, 200, 150));

// Задание 4
console.log("\nЗадание 4");
let variable = "Глобальная переменная";
function f() {
    let variable = "Локальная переменная";
    console.log(variable);
}
f();
console.log(variable);

// Задание 5
console.log("\nЗадание 5");
function calcU(x, y, z) {
    const uNumerator = Math.max(x, y) + Math.max(x + y, z);
    const uDenominator = Math.pow(Math.max(0.5, x + z), 2);
    return uNumerator / uDenominator;
}
console.log(calcU(1, 2, 3));

// Задание 6
console.log("\nЗадание 6");
function calcPerimeter(...coordinates) {
    let perimeter = 0;
    for (let i = 0; i < coordinates.length - 2; i += 2) {
        const x1 = coordinates[i];
        const y1 = coordinates[i + 1];
        const x2 = coordinates[i + 2];
        const y2 = coordinates[i + 3];
        const distance = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
        perimeter += distance;
    }
    const xFirst = coordinates[0];
    const yFirst = coordinates[1];
    const xLast = coordinates[coordinates.length - 2];
    const yLast = coordinates[coordinates.length - 1];
    const distanceToFirst = Math.sqrt(Math.pow(xLast - xFirst, 2) + Math.pow(yLast - yFirst, 2));
    perimeter += distanceToFirst;
    return perimeter;
}
console.log(calcPerimeter(0, 0, 3, 0, 3, 4, 0, 4));

// Задание 7
console.log("\nЗадание 7");
function sumSinusSequence(n) {
    if (n === 1) {
        return 1;
    } else {
        let sum = 0;
        for (let i = 1; i < n; i++) {
            sum += sumSinusSequence(i);
        }
        return Math.sin(sum);
    }
}
console.log(sumSinusSequence(1));
console.log(sumSinusSequence(2));
console.log(sumSinusSequence(5));

// Массивы

console.log("\n========== Массивы ==========");

// Задание 1
console.log("\nЗадание 1");
let arr = [2, 4, 6];
console.log(arr[2]);
console.log(arr.length);
arr.splice(1, 1);
for (const number of arr) {
    console.log(number);
}

// Задание 2
console.log("\nЗадание 2");
const countries = ["USA", "China", "India", "Brazil"];
const population = [331002651, 1444216107, 1380004385, 212559417];

function printCountryPopulation1() {
    for (let i = 0; i < countries.length; i++) {
        console.log(`${countries[i]} - Population: ${population[i]}`);
    }
}
function printCountryPopulation2() {
    for (let countryIndex in countries) {
        console.log(`${countries[countryIndex]} - Population: ${population[countryIndex]}`);
    }
}
console.log("Using for loop with a counter:");
printCountryPopulation1();
console.log("\nUsing for-in loop:");
printCountryPopulation2();

// Задание 3
console.log("\nЗадание 3");
let arr3 = ["January", "February", "March", "April", "May", "June"];
let len = arr3.pop();
console.log(arr3.join(" "));
console.log(len);

// Задание 4
console.log("\nЗадание 4");
let a4 = [1, 2, 3, 4, 5, 6, 7];
let t = a4.slice(0, 3);
console.log(t);

// Задание 5
console.log("\nЗадание 5");
let a5 = [1, 2, 3, 4, 5, 6, 7];
let d = a5.splice(1, 3);
console.log(a5);

// Задание 6
console.log("\nЗадание 6");
let array6 = [1, 2, 3, 4, 5];
array6.reverse();
console.log(array6);

// Задание 7
console.log("\nЗадание 7");
let array7 = ['c', 5, 2, 'b', 3, 1, 4, 'a'];
array7.sort();
console.log(array7);

// Задание 8
console.log("\nЗадание 8");
let array8 = [1, 2, 3, 4, 5];
console.log(array8.join("+"));

// Задание 9
console.log("\nЗадание 9");
function findMedian(arr1, arr2) {
    const mergedArray = arr1.concat(arr2);
    mergedArray.sort((a, b) => a - b);
    const length = mergedArray.length;
    const mid = Math.floor(length / 2);
    if (length % 2 === 0) {
        return (mergedArray[mid - 1] + mergedArray[mid]) / 2;
    } else {
        return mergedArray[mid];
    }
}
const arr1 = [1, 2, 5, 4, 6];
const arr2 = [8, 2, 5, 9, 5];
const median = findMedian(arr1, arr2);
console.log("Median:", median);

// Задание 10
console.log("\nЗадание 10");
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
const randomArray = createRandomArray(10, 1, 100);
console.log("Original Array:", randomArray);
const maxIndex = findMaxIndex(randomArray);
const minIndex = findMinIndex(randomArray);
swap(randomArray, maxIndex, minIndex);
console.log("Array after swapping max and min values:", randomArray);

// Задание 11
console.log("\nЗадание 11");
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

// Задание 12
console.log("\nЗадание 12");
let array12 = [10, 8, -5, 4, -1];
console.log(array12);
for (let i = 0; i < array12.length; i++) {
    if (i % 2 !== 0 && array12[i] > 0) {
        array12[i] *= 3;
    } else if (i % 2 == 0 && array12[i] < 0) {
        array12[i] /= 5;
    }
}
console.log(array12);

// Задание 13
console.log("\nЗадание 13");
const matrix13 = [
    [2, -6, 7, -3, -5],
    [9, -8, -1, 4, 0],
    [-7, 3, -2, 5, 6],
    [1, 8, 6, -4, 2],
    [-9, 7, -8, 3, 9]
];
let output13 = "";
for (let i = 0; i < matrix13.length; i++) {
    for (let j = 0; j < matrix13[i].length; j++) {
        if (matrix13[i][j] >= -5 && matrix13[i][j] <= 7) {
            output13 += matrix13[i][j] + ", ";
        }
    }
}
output13 = output13.slice(0, -2);
console.log(output13);

// Задание 14
console.log("\nЗадание 14");
const matrix14 = [
    [2, -6, 7, -3, -5],
    [9, -8, -1, 4, 0],
    [-7, 3, -2, 5, 6],
    [1, 8, 6, -4, 2],
    [-9, 7, -8, 3, 9]
];
let sumMax = 0;
for (let i = 0; i < matrix14.length; i++) {
    let max = matrix14[i][0];
    for (let j = 1; j < matrix14[i].length; j++) {
        max = Math.max(max, matrix14[i][j]);
    }
    sumMax += max;
}
let productMin = 1;
for (let j = 0; j < matrix14[0].length; j++) {
    let min = matrix14[0][j];
    for (let i = 1; i < matrix14.length; i++) {
        min = Math.min(min, matrix14[i][j]);
    }
    productMin *= min;
}
console.log(sumMax, productMin);

// Задание 15
console.log("\nЗадание 15");
const library = {
    "Пушкин": ["Евгений Онегин", "Руслан и Людмила"],
    "Есенин": ["Золотая осень", "Алые паруса", "Вечер"],
    "Данцова": ["Судьба человека"]
};
for (let author in library) {
    console.log(`Автор: ${author}`);
    console.log("Книги:");
    for (let i = 0; i < library[author].length; i++) {
        console.log(library[author][i]);
    }
    console.log("--------------------");
}