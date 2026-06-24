let age = parseInt(prompt("Enter your age:"));

if (age >= 0 && age <= 12) {
    console.log("Category: Child");
} else if (age >= 13 && age <= 19) {
    console.log("Category: Teenager");
} else if (age >= 20 && age <= 59) {
    console.log("Category: Adult");
} else if (age >= 60) {
    console.log("Category: Senior Citizen");
} else {
    console.log("Invalid Age Entered");
}