const array = [
    [  2,  -6,   7,  -3,  -5],
    [  9,  -8,  -1,   4,   0],
    [ -7,   3,  -2,   5,   6],
    [  1,   8,   6,  -4,   2],
    [ -9,   7,  -8,   3,   9]
  ];

let sum = 0, mul = 1;
for (let i = 0; i < array.length; i++) {
    let max = array[i][0];
    for (let j = 1; j < array[i].length; j++) {
        max = Math.max(max, array[i][j]);
    }
    sum += max;
}

for (let j = 0; j < array[0].length; j++) {
    let min = array[0][j];
    for (let i = 1; i < array.length; i++) {
        min = Math.min(min, array[i][j]);   
    }
    mul *= min;
}
console.log(sum, mul);