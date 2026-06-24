let employeeName = prompt("Enter Employee Name:");
let attendanceInput = prompt("Enter Attendance Status (Present/Absent):");

// Clean and check input standard matching
let isPresent = (attendanceInput && attendanceInput.toLowerCase() === "present");

// Use Ternary Operator to resolve display state
let attendanceStatus = isPresent ? "Present" : "Absent";

console.log(`Welcome ${employeeName}`);
console.log(`Attendance: ${attendanceStatus}`);