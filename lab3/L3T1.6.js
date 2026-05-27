let calculator = {};

calculator.read = function(a, b) {
    calculator.a = a;
    calculator.b = b;
};

calculator.sum = function() {
    return calculator.a + calculator.b;
};

calculator.mul = function() {
    return calculator.a * calculator.b;
};

calculator.read(2, 4);
console.log(calculator.sum())
console.log(calculator.mul())