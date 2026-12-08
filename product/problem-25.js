// Top 3 Best Customers বের করো

// তোমার কাজ
// 1. শুধু completed Orders রাখবে।
// 2. একই Customer-এর সব Order Amount যোগ করবে।
// 3. প্রত্যেক Customer-এর মোট খরচ বের করবে।
// 4. সবচেয়ে বেশি খরচ করা Top 3 Customer বের করবে।


const orders = [
  { customer: "Tanjid", amount: 5000, status: "completed" },
  { customer: "Rahim", amount: 3000, status: "completed" },
  { customer: "Tanjid", amount: 7000, status: "completed" },
  { customer: "Karim", amount: 2000, status: "pending" },
  { customer: "Rahim", amount: 4000, status: "completed" },
  { customer: "Karim", amount: 6000, status: "completed" },
  { customer: "Tanjid", amount: 2000, status: "completed" },
  { customer: "Karim", amount: 3000, status: "completed" },
];



const CompletedOrders = orders.filter(order=> order.status === "completed");

const totalAmount = CompletedOrders.reduce((acc, order)=>{
   acc[order.customer] = (acc[order.customer] || 0) + order.amount;
   return acc;
},{});

console.log(totalAmount);

const top3Customers = Object.entries(totalAmount).sort((a,b)=> b[1]-a[1]).slice(0,3);

const result = top3Customers.map(([customer, amount])=>({
    customer,
    totalAmount: amount
}))
console.log(result);