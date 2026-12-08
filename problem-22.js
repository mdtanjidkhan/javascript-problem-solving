// Find Missing Numbers
// New Challenge
//  Medium


// Filename: problem-22.js

// একটি Array দেওয়া থাকবে, যেখানে 1 থেকে n পর্যন্ত কিছু Number থাকবে। কিছু Number Missing থাকবে। তোমাকে Missing Number-গুলো বের করতে হবে।


function findMissingNumbers(numbers, n) {
    const missingNumber = [];
     for (let i= 1; i <=n; i++){
        if ( !numbers.includes(i)){
            console.log("Missing number is: " + i);
            missingNumber.push(i);
        }
     }
     return missingNumber;
}

console.log(findMissingNumbers([1, 2, 4, 6], 6));
// Output: [3, 5]

console.log(findMissingNumbers([1, 3, 5], 5));
// Output: [2, 4]

console.log(findMissingNumbers([1, 2, 3, 4], 4));
// Output: []