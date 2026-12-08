
function findLargest(numbers){
    let largest = numbers[0];
    for (const number of numbers){
        if (number > largest){
            largest = number;
        }
    }
    console.log(largest);
    return largest;
}


findLargest([12, 5, 28, 9, 17]);

// Output: 28