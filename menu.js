const prompt = require("prompt-sync")();

const menu = {
  Monday: {
    Breakfast: [
      { name: "Tea", price: 20 },
      { name: "Coffee", price: 30 },
      { name: "Sandwich", price: 80 },
      { name: "Paratha", price: 60 }
    ],
    Lunch: [
      { name: "Burger", price: 100 },
      { name: "Pizza", price: 250 },
      { name: "Pasta", price: 150 },
      { name: "Fries", price: 70 }
    ],
    Dinner: [
      { name: "Paneer Tikka", price: 180 },
      { name: "Noodles", price: 120 },
      { name: "Momos", price: 90 }
    ]
  },

  Tuesday: {
    Breakfast: [
      { name: "Poha", price: 50 },
      { name: "Tea", price: 20 },
      { name: "Bread Butter", price: 40 }
    ],
    Lunch: [
      { name: "Rajma Rice", price: 120 },
      { name: "Burger", price: 100 },
      { name: "Pizza", price: 250 }
    ],
    Dinner: [
      { name: "Paneer Curry", price: 180 },
      { name: "Roti", price: 15 },
      { name: "Noodles", price: 120 }
    ]
  },

  Wednesday: {
    Breakfast: [
      { name: "Idli", price: 60 },
      { name: "Dosa", price: 80 }
    ],
    Lunch: [
      { name: "Chole Bhature", price: 120 },
      { name: "Fried Rice", price: 140 }
    ],
    Dinner: [
      { name: "Paneer Butter Masala", price: 200 },
      { name: "Naan", price: 30 }
    ]
  },

  Thursday: {
    Breakfast: [
      { name: "Oats", price: 70 },
      { name: "Milk", price: 30 }
    ],
    Lunch: [
      { name: "Veg Biryani", price: 180 },
      { name: "Burger", price: 100 }
    ],
    Dinner: [
      { name: "Dal Makhani", price: 160 },
      { name: "Roti", price: 15 }
    ]
  },

  Friday: {
    Breakfast: [
      { name: "Aloo Paratha", price: 70 },
      { name: "Tea", price: 20 }
    ],
    Lunch: [
      { name: "Pizza", price: 250 },
      { name: "Pasta", price: 150 }
    ],
    Dinner: [
      { name: "Paneer Tikka", price: 180 },
      { name: "Soup", price: 80 }
    ]
  },

  Saturday: {
    Breakfast: [
      { name: "Cornflakes", price: 60 },
      { name: "Milk", price: 30 }
    ],
    Lunch: [
      { name: "Burger", price: 100 },
      { name: "Pizza", price: 250 }
    ],
    Dinner: [
      { name: "Noodles", price: 120 },
      { name: "Momos", price: 90 }
    ]
  },

  Sunday: {
    Breakfast: [
      { name: "Pancake", price: 100 },
      { name: "Coffee", price: 30 }
    ],
    Lunch: [
      { name: "Special Thali", price: 250 },
      { name: "Biryani", price: 200 }
    ],
    Dinner: [
      { name: "Ice Cream", price: 60 },
      { name: "Cake", price: 120 }
    ]
  }
};

console.log("\n==================================================");
console.log("           WELCOME TO FOOD ORDER SYSTEM");
console.log("==================================================\n");

console.log("Available Days:\n");

for (let day in menu) {
  console.log("• " + day);
}

let selectedDay = prompt("\nEnter Day: ").trim();

selectedDay =
  selectedDay.charAt(0).toUpperCase() +
  selectedDay.slice(1).toLowerCase();

if (!menu[selectedDay]) {
  console.log("\nInvalid Day Entered!");
  process.exit();
}

console.log(`\n=============== ${selectedDay.toUpperCase()} ===============\n`);

console.log("1. Breakfast");
console.log("2. Lunch");
console.log("3. Dinner");

let mealChoice = Number(prompt("\nSelect Meal Type: "));

let mealType;

switch (mealChoice) {
  case 1:
    mealType = "Breakfast";
    break;
  case 2:
    mealType = "Lunch";
    break;
  case 3:
    mealType = "Dinner";
    break;
  default:
    console.log("Invalid Meal Choice!");
    process.exit();
}

const mealMenu = menu[selectedDay][mealType];

console.log(`\n========== ${mealType.toUpperCase()} MENU ==========\n`);

mealMenu.forEach((item, index) => {
  console.log(
    `${index + 1}. ${item.name.padEnd(20)} ₹${item.price}`
  );
});

let totalBill = 0;
let cart = [];

while (true) {
  let choice = Number(
    prompt("\nSelect Item Number: ")
  );

  if (choice < 1 || choice > mealMenu.length) {
    console.log("Invalid Item!");
    continue;
  }

  let selectedItem = mealMenu[choice - 1];

  let quantity = Number(
    prompt("Enter Quantity: ")
  );

  if (quantity <= 0) {
    console.log("Quantity must be greater than 0!");
    continue;
  }

  let itemTotal = selectedItem.price * quantity;

  totalBill += itemTotal;

  cart.push({
    name: selectedItem.name,
    quantity,
    total: itemTotal
  });

  let more = prompt(
    "\nAdd More Items? (yes/no): "
  ).trim().toLowerCase();

  if (more !== "yes") {
    break;
  }
}

console.log("\n==================================================");
console.log("                    FINAL BILL");
console.log("==================================================\n");

cart.forEach((item, index) => {
  console.log(
    `${index + 1}. ${item.name} x ${item.quantity} = ₹${item.total}`
  );
});

console.log("\n--------------------------------------------------");
console.log(`TOTAL BILL : ₹${totalBill}`);
console.log("--------------------------------------------------");

let paidAmount = Number(
  prompt("\nCustomer Paid Amount: ₹")
);

while (paidAmount < totalBill) {
  let remaining = totalBill - paidAmount;

  console.log(
    `\nNeed More Amount: ₹${remaining}`
  );

  let extraAmount = Number(
    prompt("Enter More Money: ₹")
  );

  paidAmount += extraAmount;
}

console.log("\n==================================================");

if (paidAmount > totalBill) {
  console.log(`Total Paid     : ₹${paidAmount}`);
  console.log(
    `Return Change  : ₹${paidAmount - totalBill}`
  );
} else {
  console.log("Payment Successful!");
}

console.log("==================================================");
console.log("       THANK YOU! VISIT AGAIN");
console.log("==================================================\n");