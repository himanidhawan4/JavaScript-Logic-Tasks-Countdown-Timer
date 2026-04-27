let students = [
    { name: 'Alice', age: 22, scores: [78, 85, 92] },
    { name: 'Bob', age: 20, scores: [88, 90, 76] },
    { name: 'Charlie', age: 21, scores: [95, 80, 85] }
];
//Calculates the average score of each student.   
// - Finds the student with the highest average score.   
// - Logs: “Top Student: [Name] with an average score of [score]”.
function average(array) {
    let topStudent = "";
    let topAverage = 0;
    for (i = 0; i < array.length; i++) {
        let scores = array[i].scores;
        let total = 0;
        for (j = 0; j < scores.length; j++) {
            total = total + scores[j];
        }
        let avg = total / scores.length;
        console.log("avg of " + array[i].name+" " + avg);
        if (avg > topAverage) {
            topAverage = avg;
            topStudent = array[i].name;
        }
    }
    console.log('highest average is ' + topAverage);
    console.log('top student is ' + '' + topStudent + " with average  " + topAverage);
    
}
average(students);