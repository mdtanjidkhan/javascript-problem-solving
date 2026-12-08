// Problem 26: Monthly Revenue Report

// তোমার কাজ
// ধরো বর্তমান মাস ডিসেম্বর ২০২৬।
// 1. শুধু November মাসের Orders বের করবে।
// 2. শুধু completed Orders রাখবে।
// 3. মোট Revenue বের করবে।
// 4. মোট কতটি Completed Order হয়েছে বের করবে।
// 5. কোন Customer সবচেয়ে বেশি টাকা খরচ করেছে, সেটাও বের করবে।

const orders = [
  { customer: "Tanjid", amount: 5000, status: "completed", date: "2026-11-05" },
  { customer: "Rahim", amount: 3000, status: "completed", date: "2026-11-10" },
  { customer: "Karim", amount: 2000, status: "pending", date: "2026-11-12" },
  { customer: "Tanjid", amount: 7000, status: "completed", date: "2026-11-15" },
  { customer: "Rahim", amount: 4000, status: "completed", date: "2026-10-20" },
  { customer: "Karim", amount: 6000, status: "completed", date: "2026-11-20" },
  { customer: "Tanjid", amount: 2000, status: "completed", date: "2026-10-25" },
  { customer: "Karim", amount: 3000, status: "completed", date: "2026-11-25" },
];


const now = new Date("2026-12-01");

const lastMonth = new Date(now.getFullYear(),
now.getMonth()-1, 1);

const previousMonth = new Date(now.getFullYear(),
now.getMonth(), 1);

const novemberOrders = orders.filter((order)=>{
   const orderDate = new Date(order.date);
   const orders = order.status === "completed" && orderDate >= lastMonth && orderDate < previousMonth;
   return orders;
})
// console.log(novemberOrders);

const totalRevenue = novemberOrders.reduce((acc, order) => {
  acc[order.customer] =
    (acc[order.customer] || 0) + order.amount;

  return acc;
}, {});

// Revenue ber kora 
const revenue = novemberOrders.reduce(
  (sum, order) => sum + order.amount,
  0
);

const totalCompletedOrders = novemberOrders.length;

// console.log("Total Revenue:", revenue);
const highestSpender = Object.entries(totalRevenue).reduce(
  (max, current) => {
    return current[1] > max[1] ? current : max;
  }
);

console.log("total", highestSpender);
console.log({
  totalRevenue: revenue,
  totalOrders: totalCompletedOrders,
  topCustomer: highestSpender[0],
  customerSpent: highestSpender[1]
});