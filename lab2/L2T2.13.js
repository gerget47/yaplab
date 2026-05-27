const array = [
  [  2,  -6,   7,  -3,  -5],
  [  9,  -8,  -1,   4,   0],
  [ -7,   3,  -2,   5,   6],
  [  1,   8,   6,  -4,   2],
  [ -9,   7,  -8,   3,   9]
];

let output = "";
for (let i = 0; i < array.length; i++) {
  for (let j = 0; j < array[i].length; j++) {
    if (array[i][j] >= -5 && array[i][j] <= 7) {
      output += array[i][j] + ", ";
    }
  }
}
output = output.slice(0, -2);
console.log(output);