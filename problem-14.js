// Problem 14: Reverse an Array
// একটি Array-কে উল্টো করে নতুন Array তৈরি করতে হবে।


const numbers = [10, 20, 30, 40, 50];


const reverseNumbers = [];

for (let i = numbers.length - 1; i >= 0; i--) {
  reverseNumbers.push(numbers[i]);
}

console.log(reverseNumbers);


// Output:
// [50, 40, 30, 20, 10]