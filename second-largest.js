//JavaScript file for finding the second largest number in an array without sorting
arr1=[23, 45, 67, 89, 12, 90, 44];
var i;
let maxno=arr1[0];
let secondmaxno=arr1[0];
/*we are running loop for array ,i will take value from arr[0] to its length and find max and second largest
number in array
*/
for (i=0;i<arr1.length;i++){
    if (arr1[i]>maxno){
        secondmaxno = maxno;
        maxno = arr1[i];
    }
    else if (arr1[i] > secondmaxno && arr1[i] !== maxno) {
    secondmaxno = arr1[i];
    }
}
console.log(maxno);
console.log(secondmaxno);