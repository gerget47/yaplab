let user = new Object();
user.name = "John";
user.surname = "Smith";
user.name = "Pete";
user.name = undefined;
console.log(user.name, user.surname);