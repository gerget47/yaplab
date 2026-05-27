let animal = {jumps: null};
let rabbit = {__proto__: animal, jumps: true};

console.log(rabbit.jumps); // true, потому что таково значение свойства jumps. (1)
delete rabbit.jumps;
console.log(rabbit.jumps); // null, значение берётся из прототипа rabbit - animal. (2)
delete animal.jumps;
console.log(rabbit.jumps); // undefined, т.к. значение отстутствует и в rabbit и в его прототипе. (3)
