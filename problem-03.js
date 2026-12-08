// একটি Function তৈরি করো, যেটি একটি Array থেকে সব জোড় সংখ্যা বের করে নতুন Array Return করবে।

function getEvenNumbers(numbers) {
    const evenNumbers = [];
    for (const number of numbers) {
        if (number % 2 === 0){
            evenNumbers.push(number);
        }
    }
    console.log(evenNumbers);
    return evenNumbers;
    
}


getEvenNumbers([1, 2, 3, 4, 5, 6]);

// Expected Output: [2, 4, 6]