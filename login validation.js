// Stored credentials
let username = "admin";
let password = "12345";

// Take credentials from user
let inputUsername = prompt("Enter Username:");
let inputPassword = prompt("Enter Password:");

// Validate using Logical AND
if (inputUsername === username && inputPassword === password) {
    console.log("Login Successful");
} else {
    console.log("Invalid Username or Password");
}