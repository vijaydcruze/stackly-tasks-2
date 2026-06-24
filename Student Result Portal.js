let studentName = prompt("Enter Student Name:");
let marks = parseFloat(prompt("Enter Marks:"));

console.log(`Student Name: ${studentName}`);
console.log(`Marks: ${marks}`);

// if else-if ladder for grading
if (marks >= 90) {
    console.log("Grade: Grade A");
} else if (marks >= 75) {
    console.log("Grade: Grade B");
} else if (marks >= 50) {
    console.log("Grade: Grade C");
} else {
    console.log("Grade: Fail");
}