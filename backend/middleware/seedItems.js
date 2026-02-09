const mongoose = require("mongoose");
require("dotenv").config();
const Item = require("./models/Item");

mongoose.connect(process.env.MONGO_URI);

const items = [
  { name: "Laptop", price: 50000 },
  { name: "Phone", price: 20000 },
  { name: "Headphones", price: 2000 },
  { name: "Keyboard", price: 1500 },
  { name: "Mouse", price: 800 }
];

async function seed() {
  await Item.deleteMany();
  await Item.insertMany(items);
  console.log("Items seeded successfully");
  process.exit();
}

seed();
