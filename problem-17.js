// একটি Function তৈরি করো, যেটি Array থেকে শুধু Duplicate Number-গুলো একটি নতুন Array-তে Return করবে।

function findDuplicates(numbers){
    const duplicates = [];
    const seen = [];
    for (const num of numbers){
        // if (seen.includes(num) && !duplicates.includes(num)){
        //     duplicates.push(num)
        // }else{
        //     seen.push(num)
        // }
        if (!seen.includes(num)) {
    seen.push(num);
} else if (!duplicates.includes(num)) {
    duplicates.push(num);
}
    }
    return duplicates;
}

console.log(findDuplicates([1, 2, 2, 3, 4, 4, 5]));

// Output: [2, 4]