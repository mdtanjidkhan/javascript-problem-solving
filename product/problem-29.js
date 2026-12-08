


const sales = [
  { product: "Laptop", quantity: 2, price: 50000 },
  { product: "Mobile", quantity: 3, price: 20000 },
  { product: "Laptop", quantity: 1, price: 50000 },
  { product: "Headphone", quantity: 4, price: 10000 },
  { product: "Mobile", quantity: 2, price: 20000 }
];

const result = sales.reduce((acc, item) => {
  const oldProduct = acc.sale[item.product] || {
    totalQuantity: 0,
    totalAmount: 0
  };

  acc.sale[item.product] = {
    totalQuantity: oldProduct.totalQuantity + item.quantity,
    totalAmount: oldProduct.totalAmount + item.price * item.quantity
  };

  acc.totalSales += item.price * item.quantity;

  return acc;
}, {
  sale: {},
  totalSales: 0
});

console.log(result);

const hightestProduct = Object.entries(result.sale).reduce((max, current)=>{
    return current.totalAmount > max.totalAmount ? current : max;
})
console.log({
    hightestProduct: hightestProduct[0],
    hightestProductAmount: hightestProduct[1].totalAmount,

})


// output ai rokom paoyar jonno, amra reduce() er moddhe prottek product er jonno totalQuantity o totalAmount calculate korchi. Ekhane acc.sale[item.product] diye check kora hocche je oi product agei acc.sale object e ase kina. Jodi thake, tahole tar purono totalQuantity o totalAmount niye notun quantity o amount add kora hocche. Jodi na thake, tahole notun object create kora hocche. Ebhabe sob product er jonno totalQuantity o totalAmount calculate kora hocche, ebong shesh e totalSales o calculate kora hocche.

// {
//   sale: {
//     Laptop: {
//       totalQuantity: 3,
//       totalAmount: 150000
//     },
//     Mobile: {
//       totalQuantity: 5,
//       totalAmount: 100000
//     },
//     Headphone: {
//       totalQuantity: 4,
//       totalAmount: 40000
//     }
//   },
//   totalSales: 290000
// }