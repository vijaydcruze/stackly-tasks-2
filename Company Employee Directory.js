// Creating the object with initial or default data
let employeeDirectory = {
    name: "Vijay",
    age: 22,
    department: "Software Development",
    salary: 45000,
    experience: "1 Year"
};

console.log("--- Iterating Object Properties ---");
// Iterate over every key and value using for...in loop
for (let key in employeeDirectory) {
    console.log(`${key}: ${employeeDirectory[key]}`);
}