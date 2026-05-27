let a = {
    first: 1,
    name: "a",
    second: 2,
    third: 3
}

function multiplyNumeric(obj) {
    for (elem in obj) {
        if (typeof(obj[elem]) == typeof(1)) {
            console.log(obj[elem] *= 2)
        }
    }
}

multiplyNumeric(a)