// Duplicate Products
// File name: problem-23.js

// একটি দোকানের Product List:


const products = [
  "Laptop",
  "Mobile",
  "Laptop",
  "Headphone",
  "Mobile",
  "Tablet",
  "Laptop"
];

// Step 1: প্রতিটি Product কতবার এসেছে
const productCount = products.reduce((acc, product) => {
  acc[product] = (acc[product] || 0) + 1;
  return acc;
}, {});
console.log(productCount)
// Step 2: Duplicate Product বের করা
const duplicateProducts = Object.entries(productCount)
  .filter(([product, count]) => count > 1)
  .map(([product]) => product);

// Step 3: মোট Duplicate Product
const totalDuplicateProducts = duplicateProducts.length;

console.log({
  productCount,
  duplicateProducts,
  totalDuplicateProducts
});
