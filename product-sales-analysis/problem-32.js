
// তোমার কাজ:
// 1. শুধু completed Orders বের করো।
// 2. প্রত্যেক Customer কত টাকা Purchase করেছে হিসাব করো।
// 3. মোট Completed Orders সংখ্যা বের করো।
// 4. Total Revenue বের করো।
// 5. সবচেয়ে বেশি টাকা Purchase করা Customer বের করো।

// problem-24.js

const orders = [
  { customer: "Tanjid", amount: 1200, status: "completed" },
  { customer: "Rahim", amount: 800, status: "completed" },
  { customer: "Karim", amount: 1500, status: "pending" },
  { customer: "Tanjid", amount: 2000, status: "completed" },
  { customer: "Rahim", amount: 1000, status: "cancelled" },
  { customer: "Karim", amount: 500, status: "completed" },
  { customer: "Tanjid", amount: 700, status: "completed" }
];


const completedOrders = orders.filter(order=> order.status === "completed");

const totalAmout = completedOrders.reduce((acc, order)=>{
    acc[order.customer] = (acc[order.customer] || 0) + order.amount;
    return acc;
},{});

const totalCompletedOrdes = completedOrders.length;
const totalRevenue = completedOrders.reduce((sum, order)=>{
    return sum + order.amount;
},0)

const hightestCustomer = Object.entries(totalAmout).reduce((max, current)=>{
    return current[1] > max[1] ? current : max;
});
console.log({
     customerSales:totalAmout,
     totalOrders:totalCompletedOrdes,
     totalRevenue:totalRevenue,
     highestSpender: hightestCustomer[0]

})