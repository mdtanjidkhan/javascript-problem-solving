// Problem: Remove Duplicates

// একটি Function তৈরি করো, যেটি Array থেকে Duplicate Number বাদ দিয়ে নতুন Array Return করবে।


function removeDuplicates(numbers){
     const uniqueNumbers = [];
     for (const number of numbers){
        if (!uniqueNumbers.includes(number)){
            uniqueNumbers.push(number);
        }  
     }
     console.log(uniqueNumbers);
     return uniqueNumbers;
}



removeDuplicates([1, 2, 2, 3, 4, 4, 5]);

// Expected Output:
// [1, 2, 3, 4, 5]