// একটি Function তৈরি করো, যেটি Array-এর প্রতিটি Number কতবার আছে তা Count করে একটি Object Return করবে।

function countFrequency(numbers){
  const frequency = {};
  for (const num of numbers){
    frequency[num]= (frequency[num] || 0) + 1;
   
  }
  return frequency;
}

console.log(countFrequency([1, 2, 2, 3, 3, 3]));

// Output:
// { 1: 1, 2: 2, 3: 3 }