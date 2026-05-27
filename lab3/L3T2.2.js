let animal = {
    eat() {
        this.full = true;
    }
};

let rabbit = {
    __proto__: animal
};

rabbit.eat();
console.log(animal, rabbit); // Свойство full получает объект rabbit.
console.log(animal.full);
console.log(rabbit.full);