
// তোমার কাজ:

// আজকের তারিখ 2026-12-08 ধরে বের করবে:
// 1. আজকের Completed Orders কয়টি?
// 2. আজকের Total Sales কত?
// 3. আজকে কোন Customer সবচেয়ে বেশি টাকা খরচ করেছে?

const orders = [
  { customer: "Tanjid", amount: 1200, status: "completed", date: "2026-12-08" },
  { customer: "Rahim", amount: 800, status: "completed", date: "2026-12-08" },
  { customer: "Karim", amount: 1500, status: "pending", date: "2026-12-08" },
  { customer: "Tanjid", amount: 2000, status: "completed", date: "2026-12-07" },
  { customer: "Rahim", amount: 1000, status: "completed", date: "2026-12-08" },
  { customer: "Karim", amount: 500, status: "completed", date: "2026-12-07" }
];

const today = new Date("2026-12-08");

const isToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());

const todaysOrders = orders.filter((order)=>{
    const orderData = new Date(order.date);
    const isCompleted = order.status === "completed" && orderData.getFullYear() === isToday.getFullYear() && orderData.getMonth() === isToday.getMonth() && orderData.getDate() === isToday.getDate();
    return isCompleted;
})

const sales = todaysOrders.reduce((acc, order)=>{
   acc[order.customer] = (acc[order.customer] ||0) + order.amount 
   return acc;
},{})

const totalSales = todaysOrders.reduce((sum, order)=>{
    return sum + order.amount;
},0);
console.log("Total Sales:", totalSales);
const totalCompletedOreders = todaysOrders.length
const todaysHighestCustomer = Object.entries(sales).reduce((max, current)=>{
    return current[1] > max[1] ? current : max;
})
console.log({
    todayTotalSales: totalSales,
    todayOrder: totalCompletedOreders,
    todayHightCutomer:todaysHighestCustomer[0],
    todayHightCutomerAmount:todaysHighestCustomer[1]

})
