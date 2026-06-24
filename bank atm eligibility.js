let userName = prompt("Enter User Name:");
let accountBalance = parseFloat(prompt("Enter Account Balance:"));
let withdrawalAmount = parseFloat(prompt("Enter Withdrawal Amount:"));

// Check structural balance match
if (withdrawalAmount <= accountBalance) {
    console.log("Transaction Successful");
} else {
    console.log("Insufficient Balance");
}