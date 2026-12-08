// এবার Problem 21 — Product Sales Report

// তোমার কাজ:
// 1. প্রতিটি Product-এর মোট বিক্রি বের করবে।
// 2. সব Product-এর Total Sales বের করবে।
// 3. কোন Product সবচেয়ে বেশি বিক্রি হয়েছে সেটি বের করবে।
// শর্ত: একটি reduce() দিয়েই প্রথম দুটি কাজ করার চেষ্টা করবে। এরপর Object.entries() ব্যবহার করে সবচেয়ে বেশি বিক্রি হওয়া Product বের করবে।

const sales = [
  { product: "Laptop", quantity: 2, price: 50000 },
  { product: "Mobile", quantity: 3, price: 20000 },
  { product: "Laptop", quantity: 1, price: 50000 },
  { product: "Headphone", quantity: 4, price: 10000 },
  { product: "Mobile", quantity: 2, price: 20000 }
];


const result = sales.reduce((acc, item)=>{
    acc.sale[item.product] = (acc.sale[item.product] || 0) + item.quantity * item.price;
    acc.totalSales += item.quantity * item.price;
    return acc;

},{
    sale:{},
    totalSales: 0
});
console.log("result",result)

const hightProduct = Object.entries(result.sale).reduce((max, current)=>{
    return current[1] > max[1] ? current : max;
})

console.log({
    hightProduct: hightProduct[0],
    hightProductAmount: hightProduct[1],
    totalAmount: result.totalSales
})
