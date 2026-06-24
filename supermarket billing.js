let productName = prompt("Enter Product Name:");
let price = parseFloat(prompt("Enter Product Price:"));
let quantity = parseInt(prompt("Enter Quantity:"));

// Calculate total bill
let totalBill = price * quantity;

// Check for 10% discount eligibility
if (totalBill > 5000) {
    let discount = totalBill * 0.10;
    totalBill = totalBill - discount;
    console.log("A 10% discount has been applied!");
}

console.log(`Product: ${productName}`);
console.log(`Final Amount: ₹${totalBill.toFixed(2)}`);