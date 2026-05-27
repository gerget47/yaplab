// Объекты 

// Задание 1
console.log("Задание 1");
let user = new Object();
user.name = "John";
user.surname = "Smith";
user.name = "Pete";
delete user.name;
console.log(user);

// Задание 2
console.log("\nЗадание 2");
let myBrowser = {
    name: "Microsoft Internet Explorer",
    version: "9.0"
};
for (let element in myBrowser) {
    console.log(myBrowser[element]);
}

// Задание 3
console.log("\nЗадание 3");
function isEmpty(obj) {
    for (let elem in obj) {
        return false;
    }
    return true;
}
let emptyObj = {};
let nonEmptyObj = { a: 1 };
console.log(isEmpty(emptyObj));
console.log(isEmpty(nonEmptyObj));

// Задание 4
console.log("\nЗадание 4");
const userConst = { name: "John" };
userConst.name = "Pete";
console.log(userConst);

// Задание 5
console.log("\nЗадание 5");
let objNumeric = {
    first: 1,
    name: "a",
    second: 2,
    third: 3
};
function multiplyNumeric(obj) {
    for (let elem in obj) {
        if (typeof (obj[elem]) == typeof (1)) {
            obj[elem] *= 2;
        }
    }
}
multiplyNumeric(objNumeric);
console.log(objNumeric);

// Задание 6
console.log("\nЗадание 6");
let calculator = {};
calculator.read = function (a, b) {
    calculator.a = a;
    calculator.b = b;
};
calculator.sum = function () {
    return calculator.a + calculator.b;
};
calculator.mul = function () {
    return calculator.a * calculator.b;
};
calculator.read(2, 4);
console.log(calculator.sum());
console.log(calculator.mul());

// Задание 7
console.log("\nЗадание 7");
let ladder = {
    step: 0,
    up() {
        this.step++;
        return this;
    },
    down() {
        this.step--;
        return this;
    },
    showStep: function () {
        console.log(this.step);
        return this;
    }
};
ladder.up().up().down().showStep().down().showStep();

// Задание 8
console.log("\nЗадание 8");
function Browser(name, version) {
    this.name = name;
    this.version = version;
}
Browser.prototype.aboutBrowser = function () {
    console.log(this.name, this.version);
};
let myBrowser2 = new Browser("Microsoft Internet Explorer", "9.0");
console.log(myBrowser2.name, myBrowser2.version);
myBrowser2.aboutBrowser();

// Задание 9
console.log("\nЗадание 9");
function Employee(name, dept, phone, salary) {
    this.name = name;
    this.dept = dept;
    this.phone = phone;
    this.salary = salary;
    this.show = function () {
        console.log(this.name, this.dept, this.phone, this.salary);
    };
}
let new_emp = new Employee("Michael", "Human Resources", "24-16-61", "12000");
new_emp.show();

// Задание 10
console.log("\nЗадание 10");
function CalculatorFunc() {
    this.read = function (a, b) {
        this.a = a;
        this.b = b;
    };
    this.sum = function () {
        return this.a + this.b;
    };
    this.mul = function () {
        return this.a * this.b;
    };
}
let calc = new CalculatorFunc();
calc.read(5, 8);
console.log(calc.sum());
console.log(calc.mul());

// Задание 11
console.log("\nЗадание 11");
function Accumulator(startingValue) {
    this.value = startingValue;
    this.read = function (a) {
        this.value += a;
    };
}
let accumulator = new Accumulator(1);
accumulator.read(10);
accumulator.read(5);
console.log(accumulator.value);

// Прототипы

console.log("\n========== Прототипы ==========");

// Задание 1
console.log("\nЗадание 1 (прототипы)");
let animal = { jumps: null };
let rabbit = { __proto__: animal, jumps: true };
console.log(rabbit.jumps);
delete rabbit.jumps;
console.log(rabbit.jumps);
delete animal.jumps;
console.log(rabbit.jumps);

// Задание 2
console.log("\nЗадание 2 (прототипы)");
let animal2 = {
    eat() {
        this.full = true;
    }
};
let rabbit2 = {
    __proto__: animal2
};
rabbit2.eat();
console.log(animal2.full);
console.log(rabbit2.full);

// Задание 3
console.log("\nЗадание 3 (прототипы)");
let hamster = {
    eat(food) {
        this.stomach.push(food);
    }
};
let speedy = { __proto__: hamster, stomach: [] };
let lazy = { __proto__: hamster, stomach: [] };
speedy.eat("apple");
console.log(speedy.stomach);
console.log(lazy.stomach);

// Задание 4
console.log("\nЗадание 4 (прототипы)");
String.prototype.color = "black";
String.prototype.write = stringWrite;
String.prototype.size = 14;
function stringWrite() {
    console.log("Цвет текста: " + this.color);
    console.log("Текст: " + this.toString());
    console.log("Размер шрифта: " + this.size);
}
let s = new String("Это строка");
s.color = "red";
s.size = 20;
s.write();
let s2 = new String("Вторая строка");
s2.write();

// Задание 5
console.log("\nЗадание 5 (прототипы)");
function RabbitFunc() { }
RabbitFunc.prototype = { eats: true };
let rabbitProto = new RabbitFunc();
RabbitFunc.prototype = {};
RabbitFunc.prototype.eats = false;
delete rabbitProto.eats;
delete RabbitFunc.prototype.eats;
console.log(rabbitProto.eats);

// Классы 

console.log("\n========== Классы ==========");

// Задание 1
console.log("\nЗадание 1 (классы)");
class Clock {
    constructor(hour, min, sec) {
        this.hour = hour;
        this.min = min;
        this.sec = sec;
    }
    showTime() {
        console.log(this.hour + ":" + this.min + ":" + this.sec);
    }
}
let clock = new Clock(14, 47, 40);
clock.showTime();

// Задание 2
console.log("\nЗадание 2 (классы)");
class AnimalClass {
    constructor(name) {
        this.name = name;
    }
}
class RabbitClass extends AnimalClass {
    constructor(name) {
        super(name);
        this.created = Date.now();
    }
}
let rabbitClass = new RabbitClass("Белый кролик");
console.log(rabbitClass.name, rabbitClass.created);

// Задание 3
console.log("\nЗадание 3 (классы)");
class ClockClass {
    constructor(template) {
        this.template = template;
    }
    render() {
        let date = new Date();
        let hours = date.getHours();
        if (hours < 10) hours = '0' + hours;
        let mins = date.getMinutes();
        if (mins < 10) mins = '0' + mins;
        let secs = date.getSeconds();
        if (secs < 10) secs = '0' + secs;
        let output = this.template.replace('h', hours).replace('m', mins).replace('s', secs);
        console.log(output);
    }
    stop() {
        clearInterval(this.timer);
    }
    start() {
        this.render();
        this.timer = setInterval(() => this.render(), 1000);
    }
}
class ExtendedClock extends ClockClass {
    constructor(template, precision = 1000) {
        super(template);
        this.precision = precision;
    }
    start() {
        this.render();
        this.timer = setInterval(() => this.render(), this.precision);
    }
}
let extClock = new ExtendedClock("h:m:s", 2000);

// Задание 4
console.log("\nЗадание 4 (классы)");
class Stock {
    constructor() {
        this.boxes = [];
        this.counter = 0;
    }
    add(w, v) {
        this.boxes.push({ weight: w, volume: v, serialNumber: this.counter++, time: Date.now() });
    }
    getByW(min_w) {
        let suitableBoxes = this.boxes.filter(box => box.weight >= min_w);
        if (suitableBoxes.length === 0) return -1;
        suitableBoxes.sort((a, b) => a.weight - b.weight || a.time - b.time);
        let index = this.boxes.findIndex(box => box.serialNumber === suitableBoxes[0].serialNumber);
        return this.boxes.splice(index, 1)[0].serialNumber;
    }
    getByV(min_v) {
        let suitableBoxes = this.boxes.filter(box => box.volume >= min_v);
        if (suitableBoxes.length === 0) return -1;
        suitableBoxes.sort((a, b) => a.volume - b.volume || a.time - b.time);
        let index = this.boxes.findIndex(box => box.serialNumber === suitableBoxes[0].serialNumber);
        return this.boxes.splice(index, 1)[0].serialNumber;
    }
}
let stock = new Stock();
stock.add(10, 20);
stock.add(15, 25);
stock.add(20, 32);
stock.add(25, 45);
stock.add(18, 30);
console.log(stock.getByW(20));
console.log(stock.getByV(30));
console.log(stock.getByW(100));