function Calculator() {
    this.read = function read(a, b) {
        this.a = a;
        this.b = b;
    }
    this.sum = function sum() {
        return this.a + this.b;
    }
    this.mul = function mul() {
        return this.a * this.b;
    }
}

let calc = new Calculator();
calc.read(5, 8);
console.log(calc.sum());
console.log(calc.mul());