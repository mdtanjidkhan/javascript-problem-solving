

// একটি Function তৈরি করো, যেটি Array-এর মধ্যে সবচেয়ে বেশি বার আসা Number Return করবে।


function findMostFrequent(arr){
    const frequency = {};
     for (const item of arr){
        frequency[item] = (frequency[item] || 0) + 1;
     }
     console.log(frequency)
     let maxCount = 0;
     let mostFrequentNum = null;
     for (const item of Object.keys(frequency) ){
        if (frequency[item]> maxCount){
            maxCount = frequency[item];
            mostFrequentNum = Number(item);
        }
     }
     return mostFrequentNum;
}

console.log(findMostFrequent([1, 2, 2, 3, 3]));

// Output: 2
console.log(findMostFrequent([5, 5, 8, 8, 10]));

// Output: 5
console.log(findMostFrequent([1, 2, 2, 3, 3, 3]));

// Output: 3