let myBrowser = {
    name: "Microsoft Internet Explorer",
    version: "9.0"
};

let user = new Object();

function isEmpty(obj) {
    for (elem in obj) {
        return false
    }
    return true;
};

console.log(isEmpty(myBrowser));
console.log(isEmpty(user));