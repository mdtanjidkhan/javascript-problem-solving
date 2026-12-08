// একটি Function তৈরি করো, যেটি Array থেকে Negative Number-এর যোগফল বের করবে।



function sumNegativeNumbers(numbers){
    let sum = 0;
    for (const number of numbers){
        if (number < 0){
            sum += number;
        }
    }
    console.log(sum);
    return sum;
}

sumNegativeNumbers([-2, 5, -3, 8, -1]);

// Expected Output: -6