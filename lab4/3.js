console.log('start')

function f1(x, callback) {
    setTimeout(() => {
        const result = x * x;
        console.log(`f1(${x}) = ${result}`);
        callback(result);
    }, Math.floor(Math.random() * 1000));
}

function f2(x, callback) {
    setTimeout(() => {
        const result = 2 * x;
        console.log(`f2(${x}) = ${result}`);
        callback(result);
    }, Math.floor(Math.random() * 1000));
}

function f3(x, callback) {
    setTimeout(() => {
        const result = -2;
        console.log(`f3(${x}) = ${result}`);
        callback(result);
    }, Math.floor(Math.random() * 1000));
}

function F(x, callback) {
    f1(x, (result1) => {
        f2(x, (result2) => {
            f3(x, (result3) => {
                const finalResult = result1 + result2 + result3;
                console.log(`F(${x}) = ${finalResult}`);
                callback(finalResult);
            });
        });
    });
}

// Примеры работы программы

// a. n = 2
// console.log("a. n = 2");
F(3, () => {});

// b. n = 4
// console.log("\nb. n = 4");
function f4(x, callback) {
    setTimeout(() => {
        const result = 3 * x;
        console.log(`f4(${x}) = ${result}`);
        callback(result);
    }, Math.floor(Math.random() * 1000));
}

function F4(x, callback) {
    F(x, (result1) => {
        f4(x, (result4) => {
            const finalResult = result1 + result4;
            console.log(`F(${x}) = ${finalResult}`);
            callback(finalResult);
        });
    });
}

F4(3, () => {});

// c. n = 6
// console.log("\nc. n = 6");
function f5(x, callback) {
    setTimeout(() => {
        const result = 4 * x;
        console.log(`f5(${x}) = ${result}`);
        callback(result);
    }, Math.floor(Math.random() * 1000));
}

function f6(x, callback) {
    setTimeout(() => {
        const result = -5;
        console.log(`f6(${x}) = ${result}`);
        callback(result);
    }, Math.floor(Math.random() * 1000));
}

function F6(x, callback) {
    F4(x, (result1) => {
        f5(x, (result5) => {
            f6(x, (result6) => {
                const finalResult = result1 + result5 + result6;
                console.log(`F(${x}) = ${finalResult}`);
                callback(finalResult);
            });
        });
    });
}

F6(3, () => {});
