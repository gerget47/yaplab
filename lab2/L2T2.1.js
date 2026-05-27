let arr = [2, 4, 6];
console.log(arr[2]);
console.log(arr.length);
arr.splice(1, 1);
for (const number of arr) {
	console.log(number);
}