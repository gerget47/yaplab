// Функция для вычисления f1(x)
function f1(x) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const result = x * x;
            console.log(`f1(${x}) = ${result}`);
            resolve(result);
        }, Math.floor(Math.random() * 1000));
    });
}

// Функция для вычисления f2(x)
function f2(x) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const result = 2 * x;
            console.log(`f2(${x}) = ${result}`);
            resolve(result);
        }, Math.floor(Math.random() * 1000));
    });
}

// Функция для вычисления f3(x)
function f3(x) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const result = -2;
            console.log(`f3(${x}) = ${result}`);
            resolve(result);
        }, Math.floor(Math.random() * 1000));
    });
}

// Функция для вычисления F(x) последовательно
function F(x) {
    return f1(x)
        .then(result1 => {
            const intermediateResult1 = result1;
            console.log(`Промежуточный результат после f1: ${intermediateResult1}`);
            return f2(x)
                .then(result2 => {
                    const intermediateResult2 = intermediateResult1 + result2;
                    console.log(`Промежуточный результат после f2: ${intermediateResult2}`);
                    return f3(x)
                        .then(result3 => {
                            const finalResult = intermediateResult2 + result3;
                            console.log(`F(${x}) = ${finalResult}`);
                            return finalResult;
                        });
                });
        });
}

// Примеры работы программы

// a. n = 2
console.log("a. n = 2");
F(3);

// b. n = 4
console.log("\nb. n = 4");
function f4(x) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const result = 3 * x;
            console.log(`f4(${x}) = ${result}`);
            resolve(result);
        }, Math.floor(Math.random() * 1000));
    });
}

function F4(x) {
    return F(x)
        .then(result1 => {
            return f4(x)
                .then(result4 => {
                    const finalResult = result1 + result4;
                    console.log(`F(${x}) = ${finalResult}`);
                    return finalResult;
                });
        });
}

F4(3);

// c. n = 6
console.log("\nc. n = 6");
function f5(x) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const result = 4 * x;
            console.log(`f5(${x}) = ${result}`);
            resolve(result);
        }, Math.floor(Math.random() * 1000));
    });
}

function f6(x) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const result = -5;
            console.log(`f6(${x}) = ${result}`);
            resolve(result);
        }, Math.floor(Math.random() * 1000));
    });
}

function F6(x) {
    return F4(x)
        .then(result1 => {
            return f5(x)
                .then(result5 => {
                    return f6(x)
                        .then(result6 => {
                            const finalResult = result1 + result5 + result6;
                            console.log(`F(${x}) = ${finalResult}`);
                            return finalResult;
                        });
                });
        });
}

F6(3);
