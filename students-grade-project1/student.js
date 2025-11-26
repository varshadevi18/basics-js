const students=[];
// add students
function addStudents( name , score){
    score= Number(score);
    score= score?? 0;
    name= name.trim().toUpperCase();
    students.push({name, score});
}

// calculate grade
function getGrade(){
    return students.map((student)=>{
        let grade='F';
        if(student.score>=90) grade='A';
        else if(student.score>=75) grade='B';
        else if(student.score>=50) grade='C';
        else if(student.score>=35) grade='D';
        return {...student, grade};

    })
}

// top scorers
function getTopScores(){
     return students.filter((student)=> student.score >=75)
}

// find student
function findstudent(name){
    return students.find((student)=> student.name == name)
}
// failures
function hasFailure(){
    return student.some((student)=> student.score< 35)
}
// display
function displayAll(){

    const graded= getGrade();
    console.log("Students Data");
    console.log("Name | Score | Grade");
    graded.forEach((student)=>{
        console.log(`${student.name} | ${student.score} | ${student.grade}`);
    })
}
addStudents('Varsha', '90');
addStudents('Shreyas','80');
addStudents('Virat','30');

displayAll();
console.log("\n Top SCores:")
console.log(getTopScores());

console.log("searching for Varsha");
console.log(findstudent('VARSHA'));