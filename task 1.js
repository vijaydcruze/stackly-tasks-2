// Step 1: Gather inputs using prompt
let empName = prompt("Enter Employee Name:");
let empAge = parseInt(prompt("Enter Employee Age:"));
let empDept = prompt("Enter Employee Department:");
let empSalary = parseFloat(prompt("Enter Employee Salary:"));

// Step 2: Store details in an object
let employee = {
    name: empName,
    age: empAge,
    department: empDept,
    salary: empSalary
};

// Step 3: Print all details
console.log("--- Employee Details ---");
console.log(employee);

// Step 4: Bonus eligibility check
if (employee.salary > 30000) {
    console.log("Status: Eligible for Bonus");
} else {
    console.log("Status: Not Eligible");
}