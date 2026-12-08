// Problem 22 — Find Missing Numbers
// ধরো, একটি দোকানের Order ID ধারাবাহিকভাবে 1 থেকে 10 পর্যন্ত হওয়ার কথা। কিন্তু কয়েকটি Order ID হারিয়ে গেছে।

// তোমাকে Missing ID বের করতে হবে।

const numbers = [1, 2, 4, 6, 7, 10];
const allNumbers = Array.from(
  { length: 10 },
  (_, index) => index + 1
);
console.log(allNumbers);
const missingNumbers = allNumbers.filter((num)=>{
   return !numbers.includes(num);
})
const totalMissing = missingNumbers.length;

console.log({
    totalMiss:totalMissing,
    missingNumbers:missingNumbers
})