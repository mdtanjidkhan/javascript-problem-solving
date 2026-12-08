// Problem: Count Even Numbers

// একটি Function তৈরি করো, যেটি Array-তে কয়টি জোড় Number আছে তা Return করবে।

function countEvenNumbers(numbers){
    let count = 0;
    for (const num of numbers){
        if (num % 2 ===0){
            count++;
        }
    }
    console.log(count);
    return count;
}
countEvenNumbers([1, 2, 3, 4, 5, 6, 8]);

// Expected Output: 4