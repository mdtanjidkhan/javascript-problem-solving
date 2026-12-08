// একটি Function তৈরি করো, যেটি Array থেকে দ্বিতীয় বৃহত্তম Unique Number Return করবে।

function findSecondLargest(numbers) {
    let largest = -Infinity;
    let secondLargest = -Infinity;

    for (const num of numbers) {
        if (num > largest) {
            secondLargest = largest;
            largest = num;
        } 
        else if (num > secondLargest && num < largest) {
            secondLargest = num;
        }
    }

    return secondLargest;
}

console.log(findSecondLargest([10, 5, 20, 8, 15]));
// 15

console.log(findSecondLargest([10, 20, 20, 5]));
// 10


// Expected Output: 15