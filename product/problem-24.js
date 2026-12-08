// Top 3 Best Selling Products বের করো

// const { act } = require("react");


// তোমার কাজ
// 1. একই Product-এর বিক্রি যোগ করবে।
// 2. প্রতিটি Product-এর Total Sales বের করবে।
// 3. সবচেয়ে বেশি বিক্রি হওয়া Top 3 Product বের করবে।

const sales = [
  { product: "Laptop", quantity: 5, price: 50000 },
  { product: "Mobile", quantity: 10, price: 20000 },
  { product: "Laptop", quantity: 3, price: 50000 },
  { product: "Headphone", quantity: 15, price: 2000 },
  { product: "Mobile", quantity: 5, price: 20000 },
  { product: "Keyboard", quantity: 20, price: 1500 },
  { product: "Headphone", quantity: 5, price: 2000 },
];


const totalSales = sales.reduce((acc, item)=>{
    acc[item.product] = (acc[item.product] || 0) + item.quantity * item.price;
    return acc;
},{});


console.log(totalSales);

const top3Products = Object.entries(totalSales).sort((a,b) => b[1]-a[1]).slice(0,3);

const result = top3Products.map(([product, amount]) => ({
    product,
    totalSales: amount
}));

console.log(result);