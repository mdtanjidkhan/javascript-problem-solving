// Problem: Find the Smallest Number

// একটি Function তৈরি করো, যেটি Array থেকে সবচেয়ে ছোট Number Return করবে।

function findSmallest(numbers) {
    let smallest = numbers[0];
    for (const num of numbers){
        if (num < smallest){
            smallest = num;
        }
    }
    console.log(smallest,"smallest");
    return smallest;
    
}

findSmallest([12, 5, 28, 9, 17]);

// Expected Output: 5