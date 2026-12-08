
// একটি Array দেওয়া থাকবে। তোমাকে এমন প্রথম সংখ্যাটি খুঁজে বের করতে হবে, যেটি Array-তে মাত্র একবার এসেছে।


function findFirstNonRepeating(numbers) {
      const frequency = {};
      for (const num of numbers){
        frequency[num] = (frequency[num] || 0 ) + 1;
        console.log(frequency);
      }
     let found = null;
     for (const item of Object.keys(frequency)){
        if (frequency[item] === 1){
             found = Number(item);
            //  break;
        }
     }
     return found;

}

console.log(findFirstNonRepeating([4, 5, 1, 2, 0, 4, 1, 2]));
// Output: 5