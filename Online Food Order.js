// Array containing 8 food items
let foodItems = ["Biryani", "Paneer Tikka", "Burger", "Pizza", "Dosa", "Fried Rice", "Noodles", "Pasta"];

// Display specific array info
console.log("First Item:", foodItems[0]);
console.log("Last Item:", foodItems[foodItems.length - 1]);
console.log("Total Number of Items:", foodItems.length);

console.log("--- Menu Details ---");
// Display all food items using for...of loop
for (let item of foodItems) {
    console.log(item);
}