// Problem 13: Find the Second Smallest Number

function findSecondSmallest(numbers) {
    let smallest = Infinity;
    let secondSmallest = Infinity;
    for (const num of numbers){
        if (num < smallest){
            secondSmallest = smallest;
            smallest = num;
        } else if (num < secondSmallest && num > smallest){
            secondSmallest = num;
        }
    }
    return secondSmallest;
}


console.log(findSecondSmallest([10, 5, 20, 8, 15]));