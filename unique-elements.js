//write a function that takes two arrays and returns a new array with only
//  the unique elements from both.
arr = [];
let a1 = [7, 8, 9];
let a2 = [7,9,10, 11];
arr = a1.concat(a2);
array1 = [];
for (i = 0; i < arr.length; i++) {
    let isUnique = true;
    for (j = 0; j < arr.length; j++) {
        if (i !== j && arr[i] === arr[j]) {
            isUnique = false;
            break;
        }
    }
    if (isUnique) {
        array1.push(arr[i]);
    }
}
console.log(array1);