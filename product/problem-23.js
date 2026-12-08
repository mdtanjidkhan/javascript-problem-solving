// তোমার কাছে এই Product Sales Data আছে:

// তোমার কাজ
// 1. একই Product-এর বিক্রি একসঙ্গে যোগ করবে।
// 2. প্রতিটি Product-এর মোট বিক্রির পরিমাণ বের করবে।
// 3. কোন Product সবচেয়ে বেশি টাকার বিক্রি করেছে, সেটি বের করবে।


const sales = [
  { product: "Laptop", quantity: 5, price: 50000 },
  { product: "Mobile", quantity: 10, price: 20000 },
  { product: "Laptop", quantity: 3, price: 50000 },
  { product: "Headphone", quantity: 15, price: 2000 },
  { product: "Mobile", quantity: 5, price: 20000 },
  { product: "Headphone", quantity: 5, price: 2000 },
];

const totalSales = sales.reduce((acc, item) => {
  acc[item.product] =
    (acc[item.product] || 0) + item.quantity * item.price;

  return acc;
}, {});

console.log("totalsales",totalSales);

const highestSale = Object.entries(totalSales).reduce(
  (max, current) => {
    return current[1] > max[1] ? current : max;
  }
);

console.log({
  product: highestSale[0],
  totalSales: highestSale[1],
});

