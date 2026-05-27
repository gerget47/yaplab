// Элементы языка 

// Задание 1
console.log("Задание 1");
let x = 1;
let y = true;
let z = "string";
let v = 55432135787943213248n;
let w = null;
console.log(typeof(x), typeof(y), typeof(z), typeof(v), typeof(w));

// Задание 2
console.log("\nЗадание 2");
let first = 20;
let second = 20;
console.log(first === second, first < second, first <= second, first > second);

// Задание 3
console.log("\nЗадание 3");
let a = false;
let b = null;
let c;
console.log(a, b, c);

// Задание 4
console.log("\nЗадание 4");
console.log("1" + 2 + 3);
console.log(1 + 2 + "3");
console.log("1" - 2);
console.log("1" + -2);
console.log("1" + "1" - "1");
console.log("foo" + -"bar");
console.log(0 == "0");
console.log(0.5 + 0.1 == 0.6);
console.log(0.1 + 0.2 == 0.3);
console.log(true + true + true == 3);
console.log(true == 1);
console.log(true === 1);
console.log(1 < 2 < 3);
console.log(3 > 2 > 1);
console.log(9007199254740991 + 1 == 9007199254740991 + 2);
console.log(Math.sqrt(-1) == Math.sqrt(-1));

// Задание 5
console.log("\nЗадание 5");
let str1 = "Кто ";
let str2 = "ты ";
let str3 = "такой?";
let concatenation = str1 + str2 + str3;
console.log(concatenation);

// Задание 6
console.log("\nЗадание 6");
let str = "20";
let f = 5;
console.log(str + f);
console.log(str - f);
console.log(str * "2");
console.log(str / 2);

// Задание 7
console.log("\nЗадание 7");
let g = "12";
let h = "7.15";
console.log(Math.round(Number(g) % Number(h)));

// Задание 8
console.log("\nЗадание 8");
let m = 7;
console.log((Math.pow(m, 2) - 7 * m + 10) / (Math.pow(m, 2) - 8 * m + 12));

// Задание 9
console.log("\nЗадание 9");
let email = "example.com";
if (email.includes("@")) {
    console.log("OK");
} else {
    console.warn("Адрес должен содержать символ '@'");
}

// Управление потоком

console.log("\n========== Управление потоком ==========");

// Задание 1
console.log("\nЗадание 1");
let age = 51;
if (age >= 18 && age <= 30) {
    console.log("Для молодёжи");
} else {
    if (age >= 1 && age <= 17) {
        console.log("Для детей");
    } else {
        console.log("Для всех возрастов");
    }
}

// Задание 2
console.log("\nЗадание 2");
let aa = 4;
let bb = 8;
let max = aa > bb ? aa : bb;
console.log(max);

// Задание 3
console.log("\nЗадание 3");
let ravens = 7;
switch (ravens) {
    case 1:
        console.log(`На ветке сидит ${ravens} ворона.`);
        break;
    case 2:
    case 3:
    case 4:
        console.log(`На ветке сидит ${ravens} вороны.`);
        break;
    case 5:
    case 6:
    case 7:
    case 8:
    case 9:
    case 10:
        console.log(`На ветке сидит ${ravens} ворон.`);
        break;
    default:
        console.log("Число должно быть от 1 до 10");
}

// Задание 4
console.log("\nЗадание 4 (цикл while)");
let numberWhile = 0;
while (numberWhile <= 50) {
    if (numberWhile % 2 !== 0) {
        console.log(numberWhile);
    }
    numberWhile++;
}

console.log("\nЗадание 4 (цикл for)");
for (let numberFor = 0; numberFor <= 50; numberFor++) {
    if (numberFor % 2 !== 0) {
        console.log(numberFor);
    }
}

// Задание 5
console.log("\nЗадание 5");
let sum = 0;
for (let i = 1; i <= 15; i++) {
    if (i !== 5 && i !== 7) {
        sum += i;
    }
}
console.log("Сумма чисел от 1 до 15 (исключая 5 и 7):", sum);

// Задание 6
console.log("\nЗадание 6");
let xx = 2;
let yy = 3;
let result = 1;
let count = 0;
while (count < yy) {
    result *= xx;
    count++;
}
console.log(`${xx} в степени ${yy} равно ${result}`);